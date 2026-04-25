import sys
import os
import psutil
import subprocess
import xml.etree.ElementTree as ET
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime
import asyncio

from database import BatteryHistory, CapacityHistory, get_db

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def parse_battery_report():
    report_path = "battery-report.xml"
    if not os.path.exists(report_path):
        subprocess.run(["powercfg", "/batteryreport", "/xml"], cwd=".", stdout=subprocess.DEVNULL)
    
    if os.path.exists(report_path):
        try:
            tree = ET.parse(report_path)
            root = tree.getroot()
            ns = {'ns': 'http://schemas.microsoft.com/battery/2012'}
            
            # Find the most recent battery info
            battery = root.find('.//ns:Batteries/ns:Battery', ns)
            if battery is not None:
                design_capacity = float(battery.find('ns:DesignCapacity', ns).text)
                full_charge_capacity = float(battery.find('ns:FullChargeCapacity', ns).text)
                return design_capacity, full_charge_capacity
        except Exception as e:
            print(f"Error parsing report: {e}")
    return None, None

@app.get("/api/battery/current")
def get_current_battery():
    battery = psutil.sensors_battery()
    if not battery:
        return {"error": "Battery not found"}
    
    return {
        "percentage": battery.percent,
        "is_charging": battery.power_plugged,
        "secs_left": battery.secsleft if not battery.power_plugged else None
    }

@app.get("/api/battery/health")
def get_battery_health(db: Session = Depends(get_db)):
    # Try getting latest from DB
    latest = db.query(CapacityHistory).order_by(CapacityHistory.timestamp.desc()).first()
    
    if not latest:
        design_capacity, full_charge_capacity = parse_battery_report()
    else:
        design_capacity, full_charge_capacity = latest.design_capacity, latest.full_charge_capacity

    if design_capacity and full_charge_capacity:
        health_percent = (full_charge_capacity / design_capacity) * 100
        wear_level = 100 - health_percent
        return {
            "design_capacity": design_capacity,
            "full_charge_capacity": full_charge_capacity,
            "health_percent": round(health_percent, 2),
            "wear_level": round(wear_level, 2)
        }
    return {"error": "Could not determine capacity"}

@app.get("/api/battery/history")
def get_history(limit: int = 100, db: Session = Depends(get_db)):
    battery_hist = db.query(BatteryHistory).order_by(BatteryHistory.timestamp.desc()).limit(limit).all()
    # Reverse to get chronological order for charts
    return {
        "history": [{"timestamp": h.timestamp, "percentage": h.percentage, "is_charging": h.is_charging} for h in reversed(battery_hist)]
    }

async def poll_battery_stats():
    while True:
        try:
            battery = psutil.sensors_battery()
            if battery:
                db = next(get_db())
                new_record = BatteryHistory(
                    percentage=battery.percent,
                    is_charging=battery.power_plugged
                )
                db.add(new_record)
                db.commit()
                db.close()
        except Exception as e:
            print(f"Error polling stats: {e}")
        await asyncio.sleep(60)

async def poll_capacity_stats():
    while True:
        try:
            # Generate report and parse
            subprocess.run(["powercfg", "/batteryreport", "/xml"], cwd=".", stdout=subprocess.DEVNULL)
            design_capacity, full_charge_capacity = parse_battery_report()
            
            if design_capacity and full_charge_capacity:
                db = next(get_db())
                new_record = CapacityHistory(
                    design_capacity=design_capacity,
                    full_charge_capacity=full_charge_capacity
                )
                db.add(new_record)
                db.commit()
                db.close()
        except Exception as e:
            print(f"Error polling capacity: {e}")
        # Update every hour to minimize system load
        await asyncio.sleep(3600)

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(poll_battery_stats())
    asyncio.create_task(poll_capacity_stats())
