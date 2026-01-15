from fastapi import FastAPI, HTTPException, status, Query, APIRouter
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime, date, time, timedelta
from enum import Enum

# app = FastAPI(
#     title="Blue Reserve Employee API",
#     description="Cafeteria reservation system API for employees",
#     version="1.0.0"
# )

router = APIRouter()

# ============================================================================
# ENUMS
# ============================================================================

class BookingStatus(str, Enum):
    pending = "pending"
    confirmed = "confirmed"
    checked_in = "checked_in"
    no_show = "no_show"
    cancelled = "cancelled"
    completed = "completed"

class SeatType(str, Enum):
    standard = "standard"
    window = "window"
    corner = "corner"
    accessible = "accessible"

class NotificationStatus(str, Enum):
    unread = "unread"
    read = "read"

class NotificationType(str, Enum):
    reminder = "reminder"
    booking_confirmed = "booking_confirmed"
    booking_cancelled = "booking_cancelled"
    no_show_warning = "no_show_warning"
    system = "system"

class PenaltyType(str, Enum):
    no_show = "no_show"
    late_cancellation = "late_cancellation"
    repeated_offense = "repeated_offense"

# ============================================================================
# REQUEST/RESPONSE MODELS
# ============================================================================

# A. Authentication Models
class EmployeeLoginRequest(BaseModel):
    email: EmailStr
    password: str

class EmployeeLoginResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    employee_id: str

class ManagerInfo(BaseModel):
    id: str
    name: str
    email: EmailStr
    department: str
    phone: Optional[str] = None

class EmployeeProfileResponse(BaseModel):
    id: str
    name: str
    email: EmailStr
    department: str
    phone: Optional[str] = None
    employee_code: str
    reporting_manager: ManagerInfo
    joined_date: date
    wallet_balance: float
    no_show_count: int
    booking_limit_daily: int
    booking_limit_weekly: int
    is_suspended: bool
    created_at: datetime

class EmployeeProfileUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None

# B. Dashboard Models
class TodayBookingSummary(BaseModel):
    has_booking: bool
    booking_id: Optional[str] = None
    cafeteria_name: Optional[str] = None
    slot_name: Optional[str] = None
    seat_number: Optional[str] = None
    start_time: Optional[time] = None
    status: Optional[BookingStatus] = None
    qr_code_url: Optional[str] = None
    minutes_until_slot: Optional[int] = None
    checked_in: bool = False

class UpcomingBooking(BaseModel):
    booking_id: str
    cafeteria_name: str
    slot_name: str
    booking_date: date
    start_time: time
    end_time: time
    seat_number: str
    status: BookingStatus
    can_cancel: bool

class DashboardResponse(BaseModel):
    employee_name: str
    today_summary: TodayBookingSummary
    upcoming_bookings: List[UpcomingBooking]
    total_bookings_this_month: int
    no_show_count: int
    wallet_balance: float
    unread_notifications: int
    recent_alerts: List[str]

# C. Availability Models
class SlotAvailability(BaseModel):
    slot_id: str
    slot_name: str
    cafeteria_id: str
    cafeteria_name: str
    start_time: time
    end_time: time
    total_seats: int
    available_seats: int
    price: float
    is_peak: bool
    is_available: bool

class DateAvailability(BaseModel):
    date: date
    day_name: str
    is_available: bool
    slots: List[SlotAvailability]

class SeatAvailabilityInfo(BaseModel):
    seat_id: str
    seat_number: str
    row: int
    column: int
    seat_type: SeatType
    is_available: bool
    is_preferred: bool  # Based on employee history
    price: float

class SeatAvailabilityResponse(BaseModel):
    cafeteria_id: str
    cafeteria_name: str
    slot_id: str
    slot_name: str
    booking_date: date
    start_time: time
    end_time: time
    total_seats: int
    available_seats: int
    seats: List[SeatAvailabilityInfo]

# D. Seat Hold Models
class SeatHoldRequest(BaseModel):
    seat_id: str
    slot_id: str
    booking_date: date
    hold_duration_seconds: int = Field(300, ge=60, le=600)  # 5 min default

class SeatHoldResponse(BaseModel):
    hold_id: str
    seat_id: str
    seat_number: str
    slot_name: str
    booking_date: date
    price: float
    held_until: datetime
    expires_in_seconds: int

class SeatHoldRelease(BaseModel):
    hold_id: str

# E. Booking Confirmation Models
class BookingConfirmationRequest(BaseModel):
    hold_id: str
    confirm_payment: bool = True
    notes: Optional[str] = None

class PaymentInfo(BaseModel):
    amount: float
    currency: str = "BlueDollars"
    wallet_balance_before: float
    wallet_balance_after: float
    transaction_id: str

class BookingConfirmationResponse(BaseModel):
    booking_id: str
    seat_number: str
    cafeteria_name: str
    slot_name: str
    booking_date: date
    start_time: time
    end_time: time
    status: BookingStatus
    payment: PaymentInfo
    qr_code_url: str
    cancellation_deadline: datetime
    created_at: datetime

# F. QR Code Models
class BookingDetailsResponse(BaseModel):
    booking_id: str
    employee_name: str
    cafeteria_name: str
    cafeteria_location: str
    slot_name: str
    booking_date: date
    start_time: time
    end_time: time
    seat_number: str
    status: BookingStatus
    qr_code_url: str
    qr_code_data: str
    cost: float
    checked_in_at: Optional[datetime] = None
    can_cancel: bool
    cancellation_deadline: Optional[datetime] = None
    created_at: datetime

class QRCodeResponse(BaseModel):
    booking_id: str
    qr_code_url: str
    qr_code_data: str
    valid_until: datetime
    instructions: str

# G. Check-In Models
class CheckInStatusResponse(BaseModel):
    booking_id: str
    status: BookingStatus
    checked_in: bool
    checked_in_at: Optional[datetime] = None
    on_time: Optional[bool] = None
    delay_minutes: Optional[int] = None

class AttendanceRecordResponse(BaseModel):
    booking_id: str
    booking_date: date
    slot_name: str
    scheduled_time: time
    checked_in_at: Optional[datetime] = None
    status: BookingStatus
    punctuality_score: Optional[float] = None

# H. No-Show History Models
class NoShowRecord(BaseModel):
    booking_id: str
    cafeteria_name: str
    slot_name: str
    booking_date: date
    scheduled_time: time
    penalty_applied: float
    reason_code: Optional[str] = None
    marked_at: datetime

class WarningInfo(BaseModel):
    warning_id: str
    warning_type: str
    severity: str  # low, medium, high
    title: str
    message: str
    action_required: bool
    issued_at: datetime

class PenaltySummary(BaseModel):
    total_no_shows: int
    total_penalties: float
    current_strike_count: int
    max_strikes_allowed: int
    suspension_risk: bool
    next_penalty_amount: float
    strike_reset_date: Optional[date] = None

class NoShowHistoryResponse(BaseModel):
    no_show_records: List[NoShowRecord]
    warnings: List[WarningInfo]
    penalty_summary: PenaltySummary

# I. Booking Modification Models
class CancellationRequest(BaseModel):
    booking_id: str
    reason: Optional[str] = None

class CancellationResponse(BaseModel):
    booking_id: str
    status: BookingStatus
    refund_amount: float
    penalty_amount: float
    cancelled_at: datetime
    message: str

class CancellationEligibility(BaseModel):
    can_cancel: bool
    reason: str
    penalty_amount: float
    refund_amount: float
    deadline: Optional[datetime] = None

# J. Notifications Models
class NotificationResponse(BaseModel):
    id: str
    notification_type: NotificationType
    title: str
    message: str
    booking_id: Optional[str] = None
    status: NotificationStatus
    priority: str  # low, normal, high
    created_at: datetime
    read_at: Optional[datetime] = None

class NotificationMarkRead(BaseModel):
    notification_ids: List[str]

class NotificationPreferences(BaseModel):
    enable_booking_reminders: bool = True
    reminder_hours_before: int = Field(2, ge=1, le=24)
    enable_booking_confirmations: bool = True
    enable_cancellation_notices: bool = True
    enable_no_show_warnings: bool = True
    enable_promotional: bool = False

# K. History & Insights Models
class BookingHistoryFilter(BaseModel):
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    status: Optional[BookingStatus] = None
    cafeteria_id: Optional[str] = None

class BookingHistoryRecord(BaseModel):
    booking_id: str
    cafeteria_name: str
    slot_name: str
    booking_date: date
    start_time: time
    seat_number: str
    status: BookingStatus
    cost: float
    checked_in: bool
    created_at: datetime

class UsageSummaryResponse(BaseModel):
    total_bookings: int
    attended: int
    no_shows: int
    cancelled: int
    attendance_rate: float
    total_spent: float
    avg_cost_per_booking: float
    favorite_cafeteria: Optional[str] = None
    favorite_slot: Optional[str] = None
    most_common_day: Optional[str] = None
    booking_trend: List[dict]  # Month-wise data

class PersonalInsights(BaseModel):
    booking_frequency: str  # daily, weekly, occasional
    attendance_score: float
    spending_pattern: str  # economical, moderate, premium
    peak_booking_time: Optional[time] = None
    recommendations: List[str]

# ============================================================================
# 🔐 A. EMPLOYEE AUTHENTICATION & PROFILE
# ============================================================================

@router.post("/auth/employee/login", response_model=EmployeeLoginResponse, tags=["Authentication"])
async def employee_login(credentials: EmployeeLoginRequest):
    """Employee login with email and password"""
    # TODO: Implement authentication logic
    pass

@router.post("/auth/refresh", response_model=EmployeeLoginResponse, tags=["Authentication"])
async def refresh_token(refresh_token: str):
    """Refresh access token using refresh token"""
    # TODO: Implement token refresh logic
    pass

@router.get("/employee/profile", response_model=EmployeeProfileResponse, tags=["Authentication"])
async def get_employee_profile():
    """Get current employee profile with manager details"""
    # TODO: Implement profile retrieval
    pass

@router.put("/employee/profile", response_model=EmployeeProfileResponse, tags=["Authentication"])
async def update_employee_profile(profile: EmployeeProfileUpdate):
    """Update employee profile information"""
    # TODO: Implement profile update
    pass

@router.get("/employee/wallet", tags=["Authentication"])
async def get_wallet_balance():
    """Get current wallet balance and limits"""
    # TODO: Implement wallet balance retrieval
    pass

# ============================================================================
# 🏠 B. EMPLOYEE DASHBOARD & OVERVIEW
# ============================================================================

@router.get("/dashboard", response_model=DashboardResponse, tags=["Dashboard"])
async def get_employee_dashboard():
    """Get employee dashboard with bookings and quick stats"""
    # TODO: Implement dashboard data retrieval
    pass

@router.get("/dashboard/today", response_model=TodayBookingSummary, tags=["Dashboard"])
async def get_today_booking():
    """Get today's booking summary for quick access"""
    # TODO: Implement today's booking retrieval
    pass

@router.get("/dashboard/upcoming", response_model=List[UpcomingBooking], tags=["Dashboard"])
async def get_upcoming_bookings(days: int = Query(7, ge=1, le=30)):
    """Get upcoming bookings for specified days"""
    # TODO: Implement upcoming bookings retrieval
    pass

# ============================================================================
# 📅 C. SEAT AVAILABILITY & SLOT BROWSING
# ============================================================================

@router.get("/availability/dates", response_model=List[DateAvailability], tags=["Availability"])
async def get_available_dates(
    start_date: date = Query(...),
    end_date: date = Query(...),
    cafeteria_id: Optional[str] = Query(None)
):
    """Browse available dates and time slots"""
    # TODO: Implement date availability retrieval
    pass

@router.get("/availability/slots", response_model=List[SlotAvailability], tags=["Availability"])
async def get_available_slots(
    booking_date: date = Query(...),
    cafeteria_id: Optional[str] = Query(None)
):
    """Get available slots for a specific date"""
    # TODO: Implement slot availability retrieval
    pass

@router.get("/availability/seats", response_model=SeatAvailabilityResponse, tags=["Availability"])
async def get_seat_availability(
    slot_id: str = Query(...),
    booking_date: date = Query(...)
):
    """Get seat availability for a specific slot"""
    # TODO: Implement seat availability retrieval
    pass

@router.get("/cafeterias", tags=["Availability"])
async def get_cafeteria_list():
    """Get list of all available cafeterias"""
    # TODO: Implement cafeteria list retrieval
    pass

@router.get("/cafeterias/{cafeteria_id}", tags=["Availability"])
async def get_cafeteria_details(cafeteria_id: str):
    """Get detailed information about a specific cafeteria"""
    # TODO: Implement cafeteria details retrieval
    pass

# ============================================================================
# 🪑 D. SEAT SELECTION & TEMPORARY HOLD
# ============================================================================

@router.post("/seats/hold", response_model=SeatHoldResponse, tags=["Seat Hold"], status_code=status.HTTP_201_CREATED)
async def create_seat_hold(hold_request: SeatHoldRequest):
    """Temporarily reserve a seat during booking flow"""
    # TODO: Implement seat hold creation
    pass

@router.get("/seats/hold/{hold_id}", response_model=SeatHoldResponse, tags=["Seat Hold"])
async def get_seat_hold_status(hold_id: str):
    """Check status of a seat hold"""
    # TODO: Implement hold status retrieval
    pass

@router.delete("/seats/hold/{hold_id}", tags=["Seat Hold"], status_code=status.HTTP_204_NO_CONTENT)
async def release_seat_hold(hold_id: str):
    """Release seat hold on timeout or manual cancel"""
    # TODO: Implement seat hold release
    pass

@router.patch("/seats/hold/{hold_id}/extend", response_model=SeatHoldResponse, tags=["Seat Hold"])
async def extend_seat_hold(hold_id: str, extend_seconds: int = Query(60, ge=30, le=180)):
    """Extend seat hold duration"""
    # TODO: Implement hold extension
    pass

# ============================================================================
# 💳 E. BOOKING CONFIRMATION & PAYMENT
# ============================================================================

@router.post("/bookings/confirm", response_model=BookingConfirmationResponse, tags=["Booking"], status_code=status.HTTP_201_CREATED)
async def confirm_booking(confirmation: BookingConfirmationRequest):
    """Confirm booking and process Blue Dollar payment"""
    # TODO: Implement booking confirmation and payment
    pass

@router.get("/bookings/{booking_id}/payment-details", tags=["Booking"])
async def get_payment_details(booking_id: str):
    """Get payment transaction details for a booking"""
    # TODO: Implement payment details retrieval
    pass

@router.post("/bookings/validate", tags=["Booking"])
async def validate_booking_request(hold_id: str):
    """Validate booking eligibility before confirmation"""
    # TODO: Implement booking validation
    pass

# ============================================================================
# 📱 F. QR CODE GENERATION & ACCESS
# ============================================================================

@router.get("/bookings/{booking_id}", response_model=BookingDetailsResponse, tags=["QR Code"])
async def get_booking_details(booking_id: str):
    """Get complete booking details including QR code"""
    # TODO: Implement booking details retrieval
    pass

@router.get("/bookings/{booking_id}/qr", response_model=QRCodeResponse, tags=["QR Code"])
async def get_booking_qr_code(booking_id: str):
    """Generate or retrieve QR code for check-in"""
    # TODO: Implement QR code generation/retrieval
    pass

@router.get("/bookings/{booking_id}/qr/refresh", response_model=QRCodeResponse, tags=["QR Code"])
async def refresh_qr_code(booking_id: str):
    """Refresh QR code if expired or compromised"""
    # TODO: Implement QR code refresh
    pass

# ============================================================================
# ⏰ G. CHECK-IN STATUS & ATTENDANCE TRACKING
# ============================================================================

@router.get("/bookings/{booking_id}/checkin-status", response_model=CheckInStatusResponse, tags=["Check-In"])
async def get_checkin_status(booking_id: str):
    """Get real-time check-in status for a booking"""
    # TODO: Implement check-in status retrieval
    pass

@router.get("/attendance/record", response_model=List[AttendanceRecordResponse], tags=["Check-In"])
async def get_attendance_record(
    start_date: Optional[date] = Query(None),
    end_date: Optional[date] = Query(None)
):
    """Get attendance records with punctuality scores"""
    # TODO: Implement attendance record retrieval
    pass

@router.get("/bookings/{booking_id}/live-status", tags=["Check-In"])
async def get_live_booking_status(booking_id: str):
    """Get live booking status updates (for real-time UI)"""
    # TODO: Implement live status retrieval
    pass

# ============================================================================
# 🚫 H. NO-SHOW HISTORY & WARNINGS
# ============================================================================

@router.get("/no-shows/history", response_model=List[NoShowRecord], tags=["No-Show History"])
async def get_noshow_history(
    start_date: Optional[date] = Query(None),
    end_date: Optional[date] = Query(None)
):
    """Get history of all no-show incidents"""
    # TODO: Implement no-show history retrieval
    pass

@router.get("/warnings", response_model=List[WarningInfo], tags=["No-Show History"])
async def get_warnings(active_only: bool = Query(True)):
    """Get warnings and penalties issued to employee"""
    # TODO: Implement warnings retrieval
    pass

@router.get("/penalties/summary", response_model=PenaltySummary, tags=["No-Show History"])
async def get_penalty_summary():
    """Get comprehensive penalty and strike summary"""
    # TODO: Implement penalty summary retrieval
    pass

@router.get("/no-shows/impact", tags=["No-Show History"])
async def get_noshow_impact():
    """Get impact analysis of no-shows on employee account"""
    # TODO: Implement no-show impact analysis
    pass

# ============================================================================
# 🔁 I. BOOKING CANCELLATION & MODIFICATIONS
# ============================================================================

@router.get("/bookings/{booking_id}/cancellation-eligibility", response_model=CancellationEligibility, tags=["Cancellation"])
async def check_cancellation_eligibility(booking_id: str):
    """Check if booking can be cancelled and view penalties"""
    # TODO: Implement cancellation eligibility check
    pass

@router.patch("/bookings/{booking_id}/cancel", response_model=CancellationResponse, tags=["Cancellation"])
async def cancel_booking(booking_id: str, cancellation: CancellationRequest):
    """Cancel booking within allowed window"""
    # TODO: Implement booking cancellation
    pass

@router.get("/policies/cancellation", tags=["Cancellation"])
async def get_cancellation_policy():
    """Get cancellation policy and penalty rules"""
    # TODO: Implement policy retrieval
    pass

# ============================================================================
# 🔔 J. NOTIFICATIONS & REMINDERS
# ============================================================================

@router.get("/notifications", response_model=List[NotificationResponse], tags=["Notifications"])
async def get_notifications(
    status: Optional[NotificationStatus] = Query(None),
    notification_type: Optional[NotificationType] = Query(None),
    limit: int = Query(50, ge=1, le=200)
):
    """Get notifications and reminders"""
    # TODO: Implement notifications retrieval
    pass

@router.patch("/notifications/mark-read", tags=["Notifications"])
async def mark_notifications_read(mark_read: NotificationMarkRead):
    """Mark notifications as read"""
    # TODO: Implement notification marking
    pass

@router.patch("/notifications/mark-all-read", tags=["Notifications"])
async def mark_all_read():
    """Mark all notifications as read"""
    # TODO: Implement bulk marking
    pass

@router.get("/notifications/unread-count", tags=["Notifications"])
async def get_unread_count():
    """Get count of unread notifications"""
    # TODO: Implement unread count retrieval
    pass

@router.get("/notifications/preferences", response_model=NotificationPreferences, tags=["Notifications"])
async def get_notification_preferences():
    """Get notification preferences"""
    # TODO: Implement preferences retrieval
    pass

@router.put("/notifications/preferences", response_model=NotificationPreferences, tags=["Notifications"])
async def update_notification_preferences(preferences: NotificationPreferences):
    """Update notification preferences"""
    # TODO: Implement preferences update
    pass

# ============================================================================
# 📊 K. BOOKING HISTORY & INSIGHTS
# ============================================================================

@router.get("/bookings/history", response_model=List[BookingHistoryRecord], tags=["History & Insights"])
async def get_booking_history(
    start_date: Optional[date] = Query(None),
    end_date: Optional[date] = Query(None),
    status: Optional[BookingStatus] = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100)
):
    """Get complete booking history with filters"""
    # TODO: Implement booking history retrieval
    pass

@router.get("/usage/summary", response_model=UsageSummaryResponse, tags=["History & Insights"])
async def get_usage_summary(
    start_date: date = Query(...),
    end_date: date = Query(...)
):
    """Get usage summary and statistics"""
    # TODO: Implement usage summary retrieval
    pass

@router.get("/insights/personal", response_model=PersonalInsights, tags=["History & Insights"])
async def get_personal_insights():
    """Get personalized insights and recommendations"""
    # TODO: Implement insights generation
    pass

@router.get("/bookings/statistics", tags=["History & Insights"])
async def get_booking_statistics(
    period: str = Query("month", regex="^(week|month|quarter|year)$")
):
    """Get detailed booking statistics for a period"""
    # TODO: Implement statistics retrieval
    pass

# ============================================================================
# ROOT ENDPOINT
# ============================================================================

# @app.get("/", tags=["Root"])
# async def root():
#     """API health check and welcome message"""
#     return {
#         "message": "Blue Reserve Employee API",
#         "version": "1.0.0",
#         "status": "operational",
#         "role": "employee"
#     }

# if __name__ == "__main__":
    # import uvicorn
    # uvicorn.run(app, host="0.0.0.0", port=8002)


    