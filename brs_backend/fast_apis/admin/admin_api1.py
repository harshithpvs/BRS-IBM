# from fastapi import FastAPI, HTTPException, APIRouter
# from pydantic import BaseModel
# from datetime import date, time
# from typing import Optional
# import asyncpg
# import os
# import asyncio

# router = APIRouter()


# print(f"DB URL {DATABASE_URL}")


# # async def test_connection():
# #     try:
# #         conn = await asyncpg.connect(DATABASE_URL)
# #         print("✅ Connected successfully!")
# #         await conn.close()
# #     except Exception as e:
# #         print(f"❌ Connection failed: {e}")

# # 

# # if __name__ == "__main__":
# #     asyncio.run(test_connection())


# # Pydantic Models
# class CafeteriaCreate(BaseModel):
#     location_id: int
#     name: str
#     description: Optional[str] = None
#     total_seats_per_slot: int = 100
#     number_of_zones: int = 4

# class SlotCreate(BaseModel):
#     cafeteria_id: int
#     slot_name: str
#     start_time: time
#     end_time: time
#     price: float

# class SeatBooking(BaseModel):
#     user_id: int
#     cafeteria_id: int
#     slot_id: int
#     zone_name: str
#     seat_number: int
#     booking_date: date

# # ADMIN: Create cafeteria and auto-generate seats
# @router.post("/admin/cafeteria")
# async def create_cafeteria(cafeteria: CafeteriaCreate):
#     conn = await asyncpg.connect(DATABASE_URL)
    
#     # Insert cafeteria
#     cafeteria_id = await conn.fetchval(
#         """INSERT INTO cafeterias (location_id, name, description, total_seats_per_slot, number_of_zones)
#            VALUES ($1, $2, $3, $4, $5) RETURNING id""",
#         cafeteria.location_id, cafeteria.name, cafeteria.description,
#         cafeteria.total_seats_per_slot, cafeteria.number_of_zones
#     )
    
#     await conn.close()
#     return {"cafeteria_id": cafeteria_id, "message": "Cafeteria created"}

# # ADMIN: Create time slot and auto-generate seats for all zones
# @router.post("/admin/slot")
# async def create_slot(slot: SlotCreate):
#     conn = await asyncpg.connect(DATABASE_URL)
    
#     # Insert slot
#     slot_id = await conn.fetchval(
#         """INSERT INTO cafeteria_slots (cafeteria_id, slot_name, start_time, end_time, price)
#            VALUES ($1, $2, $3, $4, $5) RETURNING id""",
#         slot.cafeteria_id, slot.slot_name, slot.start_time, slot.end_time, slot.price
#     )
    
#     # Get cafeteria details to know how many zones
#     cafeteria = await conn.fetchrow(
#         "SELECT total_seats_per_slot, number_of_zones FROM cafeterias WHERE id = $1",
#         slot.cafeteria_id
#     )
    
#     seats_per_zone = cafeteria['total_seats_per_slot'] // cafeteria['number_of_zones']
    
#     # Auto-generate seats for each zone
#     for zone_idx in range(cafeteria['number_of_zones']):
#         zone_name = f"Zone {chr(65 + zone_idx)}"  # Zone A, Zone B, Zone C...
        
#         for seat_num in range(1, seats_per_zone + 1):
#             await conn.execute(
#                 """INSERT INTO seats (cafeteria_id, slot_id, zone_name, seat_number, status)
#                    VALUES ($1, $2, $3, $4, 'AVAILABLE')""",
#                 slot.cafeteria_id, slot_id, zone_name, seat_num
#             )
    
#     await conn.close()
#     return {
#         "slot_id": slot_id,
#         "message": f"Slot created with {cafeteria['total_seats_per_slot']} seats across {cafeteria['number_of_zones']} zones"
#     }

# # USER: Get available seats for a zone-slot
# @router.get("/seats/available")
# async def get_available_seats(cafeteria_id: int, slot_id: int, zone_name: str):
#     conn = await asyncpg.connect(DATABASE_URL)
    
#     seats = await conn.fetch(
#         """SELECT id, seat_number, status 
#            FROM seats 
#            WHERE cafeteria_id = $1 AND slot_id = $2 AND zone_name = $3
#            ORDER BY seat_number""",
#         cafeteria_id, slot_id, zone_name
#     )
    
#     await conn.close()
#     return {"seats": [dict(seat) for seat in seats]}

# # USER: Book a seat
# @router.post("/booking")
# async def book_seat(booking: SeatBooking):
#     conn = await asyncpg.connect(DATABASE_URL)
    
#     # Check if seat is available
#     seat = await conn.fetchrow(
#         """SELECT id, status FROM seats 
#            WHERE cafeteria_id = $1 AND slot_id = $2 
#            AND zone_name = $3 AND seat_number = $4""",
#         booking.cafeteria_id, booking.slot_id, booking.zone_name, booking.seat_number
#     )
    
#     if not seat:
#         raise HTTPException(status_code=404, detail="Seat not found")
    
#     if seat['status'] != 'AVAILABLE':
#         raise HTTPException(status_code=400, detail=f"Seat is {seat['status']}")
    
#     # Update seat status to BOOKED
#     await conn.execute(
#         """UPDATE seats 
#            SET status = 'BOOKED', booked_by_user_id = $1, booking_date = $2, updated_at = NOW()
#            WHERE id = $3""",
#         booking.user_id, booking.booking_date, seat['id']
#     )
    
#     await conn.close()
#     return {"message": "Seat booked successfully", "seat_id": seat['id']}




from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, time, date
import asyncpg

router = APIRouter(prefix="/api/admin", tags=["Admin - Cafeteria Management"])

# ==================== DATABASE CONNECTION ====================

DATABASE_URL = "postgresql://pannaga:qwe1234@localhost:5432/BRS_Team8"

async def get_db_connection():
    """Get database connection"""
    return await asyncpg.connect(DATABASE_URL)

# ==================== PYDANTIC MODELS ====================

class CafeteriaCreate(BaseModel):
    location_id: int
    name: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = None
    total_seats_per_slot: int = Field(100, ge=1, le=101)
    number_of_zones: int = Field(4, ge=1, le=10)
    is_active: bool = True

class CafeteriaUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = None
    is_active: Optional[bool] = None

class CafeteriaResponse(BaseModel):
    id: int
    location_id: int
    location_name: str
    name: str
    description: Optional[str]
    total_seats_per_slot: int
    number_of_zones: int
    seats_per_zone: int
    is_active: bool
    total_slots: int
    created_at: datetime
    updated_at: datetime

class ZoneSeats(BaseModel):
    zone_name: str
    total_seats: int
    available: int
    booked: int
    blocked: int
    seats: List[dict]

class SlotLayout(BaseModel):
    slot_id: int
    slot_name: str
    start_time: str
    end_time: str
    zones: List[ZoneSeats]

class SeatLayoutResponse(BaseModel):
    cafeteria_id: int
    cafeteria_name: str
    total_seats_per_slot: int
    number_of_zones: int
    slots: List[SlotLayout]

class SeatStatusUpdate(BaseModel):
    status: str = Field(..., pattern="^(AVAILABLE|BLOCKED|MAINTENANCE)$")

# ==================== HELPER FUNCTIONS ====================

async def generate_seats_for_slot(conn, cafeteria_id: int, slot_id: int, total_seats: int, num_zones: int):
    """Auto-generate seats when a new slot is created"""
    seats_per_zone = total_seats // num_zones
    
    for zone_idx in range(num_zones):
        zone_name = f"Zone {chr(65 + zone_idx)}"  # Zone A, Zone B, etc.
        
        for seat_num in range(1, seats_per_zone + 1):
            await conn.execute(
                """INSERT INTO seats (cafeteria_id, slot_id, zone_name, seat_number, status)
                   VALUES ($1, $2, $3, $4, 'AVAILABLE')
                   ON CONFLICT (cafeteria_id, slot_id, zone_name, seat_number) DO NOTHING""",
                cafeteria_id, slot_id, zone_name, seat_num
            )

# ==================== ENDPOINTS ====================

@router.get("/cafeterias", response_model=List[CafeteriaResponse])
async def get_cafeterias(
    location_id: Optional[int] = None,
    is_active: Optional[bool] = None
):
    """
    Get list of all cafeterias with optional filters
    
    Query Parameters:
    - location_id: Filter by specific location
    - is_active: Filter by active/inactive status
    """
    conn = await get_db_connection()
    
    try:
        # Build dynamic query
        query = """
            SELECT 
                c.id,
                c.location_id,
                l.name as location_name,
                c.name,
                c.description,
                c.total_seats_per_slot,
                c.number_of_zones,
                (c.total_seats_per_slot / c.number_of_zones) as seats_per_zone,
                c.is_active,
                COALESCE(COUNT(DISTINCT cs.id), 0) as total_slots,
                c.created_at,
                c.updated_at
            FROM cafeterias c
            LEFT JOIN locations l ON c.location_id = l.id
            LEFT JOIN cafeteria_slots cs ON c.id = cs.cafeteria_id AND cs.is_active = true
            WHERE 1=1
        """
        
        params = []
        param_idx = 1
        
        if location_id is not None:
            query += f" AND c.location_id = ${param_idx}"
            params.append(location_id)
            param_idx += 1
        
        if is_active is not None:
            query += f" AND c.is_active = ${param_idx}"
            params.append(is_active)
            param_idx += 1
        
        query += " GROUP BY c.id, l.name ORDER BY c.created_at DESC"
        
        rows = await conn.fetch(query, *params)
        
        return [dict(row) for row in rows]
        
    finally:
        await conn.close()


@router.post("/cafeterias", response_model=CafeteriaResponse, status_code=status.HTTP_201_CREATED)
async def create_cafeteria(cafeteria: CafeteriaCreate):
    """
    Create a new cafeteria
    
    This will create the cafeteria structure. Seats will be auto-generated 
    when you create time slots for this cafeteria.
    """
    conn = await get_db_connection()
    
    try:
        # 1. Verify location exists
        location = await conn.fetchrow(
            "SELECT id, name FROM locations WHERE id = $1",
            cafeteria.location_id
        )
        
        if not location:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Location with id {cafeteria.location_id} not found"
            )
        
        # 2. Check for duplicate cafeteria name in same location
        existing = await conn.fetchval(
            "SELECT id FROM cafeterias WHERE location_id = $1 AND LOWER(name) = LOWER($2)",
            cafeteria.location_id,
            cafeteria.name
        )
        
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Cafeteria '{cafeteria.name}' already exists in this location"
            )
        
        # 3. Validate seats division
        if cafeteria.total_seats_per_slot % cafeteria.number_of_zones != 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Total seats ({cafeteria.total_seats_per_slot}) must be evenly divisible by zones ({cafeteria.number_of_zones}). "
                       f"Suggested: Use {cafeteria.number_of_zones * (cafeteria.total_seats_per_slot // cafeteria.number_of_zones)} seats instead."
            )
        
        # 4. Insert cafeteria
        row = await conn.fetchrow(
            """
            INSERT INTO cafeterias (
                location_id, name, description, total_seats_per_slot, 
                number_of_zones, is_active, created_at, updated_at
            )
            VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
            RETURNING *
            """,
            cafeteria.location_id,
            cafeteria.name,
            cafeteria.description,
            cafeteria.total_seats_per_slot,
            cafeteria.number_of_zones,
            cafeteria.is_active
        )
        
        # 5. Create default booking policy
        await conn.execute(
            """
            INSERT INTO booking_policies (
                cafeteria_id, 
                max_bookings_per_user_per_day,
                cancellation_cutoff_minutes,
                no_show_grace_minutes,
                created_at,
                updated_at
            )
            VALUES ($1, 2, 60, 15, NOW(), NOW())
            """,
            row['id']
        )
        
        seats_per_zone = cafeteria.total_seats_per_slot // cafeteria.number_of_zones
        
        return {
            "id": row['id'],
            "location_id": row['location_id'],
            "location_name": location['name'],
            "name": row['name'],
            "description": row['description'],
            "total_seats_per_slot": row['total_seats_per_slot'],
            "number_of_zones": row['number_of_zones'],
            "seats_per_zone": seats_per_zone,
            "is_active": row['is_active'],
            "total_slots": 0,
            "created_at": row['created_at'],
            "updated_at": row['updated_at']
        }
        
    finally:
        await conn.close()


@router.put("/cafeterias/{cafeteria_id}", response_model=CafeteriaResponse)
async def update_cafeteria(cafeteria_id: int, cafeteria: CafeteriaUpdate):
    """
    Update existing cafeteria details
    
    Note: You cannot change total_seats_per_slot or number_of_zones 
    after creation to avoid data inconsistency with existing bookings.
    """
    conn = await get_db_connection()
    
    try:
        # 1. Check if cafeteria exists
        existing = await conn.fetchrow(
            """
            SELECT c.*, l.name as location_name, COUNT(DISTINCT cs.id) as total_slots
            FROM cafeterias c
            LEFT JOIN locations l ON c.location_id = l.id
            LEFT JOIN cafeteria_slots cs ON c.id = cs.cafeteria_id
            WHERE c.id = $1
            GROUP BY c.id, l.name
            """,
            cafeteria_id
        )
        
        if not existing:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Cafeteria with id {cafeteria_id} not found"
            )
        
        # 2. Build update query dynamically
        update_fields = []
        params = []
        param_idx = 1
        
        if cafeteria.name is not None:
            # Check for duplicate name
            duplicate = await conn.fetchval(
                "SELECT id FROM cafeterias WHERE location_id = $1 AND LOWER(name) = LOWER($2) AND id != $3",
                existing['location_id'],
                cafeteria.name,
                cafeteria_id
            )
            if duplicate:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Cafeteria name '{cafeteria.name}' already exists in this location"
                )
            
            update_fields.append(f"name = ${param_idx}")
            params.append(cafeteria.name)
            param_idx += 1
        
        if cafeteria.description is not None:
            update_fields.append(f"description = ${param_idx}")
            params.append(cafeteria.description)
            param_idx += 1
        
        if cafeteria.is_active is not None:
            update_fields.append(f"is_active = ${param_idx}")
            params.append(cafeteria.is_active)
            param_idx += 1
        
        if not update_fields:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="No fields to update"
            )
        
        # 3. Add updated_at
        update_fields.append(f"updated_at = NOW()")
        
        # 4. Execute update
        params.append(cafeteria_id)
        query = f"""
            UPDATE cafeterias 
            SET {', '.join(update_fields)}
            WHERE id = ${param_idx}
            RETURNING *
        """
        
        row = await conn.fetchrow(query, *params)
        
        seats_per_zone = row['total_seats_per_slot'] // row['number_of_zones']
        
        return {
            "id": row['id'],
            "location_id": row['location_id'],
            "location_name": existing['location_name'],
            "name": row['name'],
            "description": row['description'],
            "total_seats_per_slot": row['total_seats_per_slot'],
            "number_of_zones": row['number_of_zones'],
            "seats_per_zone": seats_per_zone,
            "is_active": row['is_active'],
            "total_slots": existing['total_slots'],
            "created_at": row['created_at'],
            "updated_at": row['updated_at']
        }
        
    finally:
        await conn.close()


@router.get("/cafeterias/{cafeteria_id}/seats", response_model=SeatLayoutResponse)
async def get_seat_layout(
    cafeteria_id: int,
    slot_id: Optional[int] = None,
    booking_date: Optional[date] = None
):
    """
    Get complete seat layout for a cafeteria
    
    Query Parameters:
    - slot_id: Filter by specific time slot (optional)
    - booking_date: Show bookings for specific date (optional, defaults to today)
    
    Returns all zones with seat availability for each time slot
    """
    conn = await get_db_connection()
    
    try:
        # 1. Get cafeteria details
        cafeteria = await conn.fetchrow(
            "SELECT * FROM cafeterias WHERE id = $1",
            cafeteria_id
        )
        
        if not cafeteria:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Cafeteria with id {cafeteria_id} not found"
            )
        
        # 2. Get all slots or specific slot
        if slot_id:
            slots = await conn.fetch(
                "SELECT * FROM cafeteria_slots WHERE cafeteria_id = $1 AND id = $2 AND is_active = true",
                cafeteria_id, slot_id
            )
        else:
            slots = await conn.fetch(
                "SELECT * FROM cafeteria_slots WHERE cafeteria_id = $1 AND is_active = true ORDER BY start_time",
                cafeteria_id
            )
        
        if not slots:
            return {
                "cafeteria_id": cafeteria_id,
                "cafeteria_name": cafeteria['name'],
                "total_seats_per_slot": cafeteria['total_seats_per_slot'],
                "number_of_zones": cafeteria['number_of_zones'],
                "slots": []
            }
        
        # 3. Build seat layout for each slot
        slot_layouts = []
        
        for slot in slots:
            # Get all seats for this slot grouped by zone
            seats = await conn.fetch(
                """
                SELECT 
                    zone_name,
                    seat_number,
                    status,
                    booked_by_user_id,
                    booking_date,
                    id
                FROM seats
                WHERE cafeteria_id = $1 AND slot_id = $2
                ORDER BY zone_name, seat_number
                """,
                cafeteria_id, slot['id']
            )
            
            # Group seats by zone
            zones_dict = {}
            for seat in seats:
                zone = seat['zone_name']
                if zone not in zones_dict:
                    zones_dict[zone] = {
                        'zone_name': zone,
                        'total_seats': 0,
                        'available': 0,
                        'booked': 0,
                        'blocked': 0,
                        'seats': []
                    }
                
                zones_dict[zone]['total_seats'] += 1
                
                # Count by status
                if seat['status'] == 'AVAILABLE':
                    zones_dict[zone]['available'] += 1
                elif seat['status'] == 'BOOKED':
                    zones_dict[zone]['booked'] += 1
                elif seat['status'] in ('BLOCKED', 'MAINTENANCE'):
                    zones_dict[zone]['blocked'] += 1
                
                zones_dict[zone]['seats'].append({
                    'id': seat['id'],
                    'seat_number': seat['seat_number'],
                    'status': seat['status'],
                    'booked_by': seat['booked_by_user_id'],
                    'booking_date': str(seat['booking_date']) if seat['booking_date'] else None
                })
            
            slot_layouts.append({
                'slot_id': slot['id'],
                'slot_name': slot['slot_name'],
                'start_time': str(slot['start_time']),
                'end_time': str(slot['end_time']),
                'zones': list(zones_dict.values())
            })
        
        return {
            "cafeteria_id": cafeteria_id,
            "cafeteria_name": cafeteria['name'],
            "total_seats_per_slot": cafeteria['total_seats_per_slot'],
            "number_of_zones": cafeteria['number_of_zones'],
            "slots": slot_layouts
        }
        
    finally:
        await conn.close()


@router.patch("/seats/{seat_id}")
async def update_seat_status(seat_id: int, status_update: SeatStatusUpdate):
    """
    Update status of a specific seat
    
    Valid statuses:
    - AVAILABLE: Seat is free for booking
    - BLOCKED: Admin has blocked this seat
    - MAINTENANCE: Seat is under maintenance
    
    Note: Use the booking API to set status to BOOKED
    """
    conn = await get_db_connection()
    
    try:
        # 1. Get current seat details
        seat = await conn.fetchrow(
            """
            SELECT s.*, c.name as cafeteria_name, cs.slot_name
            FROM seats s
            JOIN cafeterias c ON s.cafeteria_id = c.id
            JOIN cafeteria_slots cs ON s.slot_id = cs.id
            WHERE s.id = $1
            """,
            seat_id
        )
        
        if not seat:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Seat with id {seat_id} not found"
            )
        
        # 2. Validate status change
        if status_update.status == 'BOOKED':
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot manually set seat to BOOKED. Use the booking endpoint instead."
            )
        
        # 3. If seat is currently booked, prevent status change
        if seat['status'] == 'BOOKED' and seat['booked_by_user_id'] is not None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Cannot change status of a booked seat. Cancel the booking first."
            )
        
        # 4. Update seat status
        await conn.execute(
            """
            UPDATE seats 
            SET status = $1, 
                booked_by_user_id = NULL, 
                booking_date = NULL,
                updated_at = NOW()
            WHERE id = $2
            """,
            status_update.status,
            seat_id
        )
        
        return {
            "message": f"Seat status updated successfully",
            "seat_id": seat_id,
            "cafeteria": seat['cafeteria_name'],
            "slot": seat['slot_name'],
            "zone": seat['zone_name'],
            "seat_number": seat['seat_number'],
            "old_status": seat['status'],
            "new_status": status_update.status
        }
        
    finally:
        await conn.close()