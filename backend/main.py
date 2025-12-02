from fastapi import FastAPI, File, UploadFile
import pytesseract
import cv2
import numpy as np
from io import BytesIO

app = FastAPI()

# Preprocessing function
def preprocess_image(image_data):
    nparr = np.frombuffer(image_data, np.uint8)
    image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 150, 255, cv2.THRESH_BINARY)
    return thresh

# Extract Aadhaar details function
def extract_details(text):
    details = {"name": None, "dob": None, "aadhar_number": None, "father_name": None, "phone": None}
    
    lines = text.split("\n")
    for line in lines:
        line = line.strip()
        if "DOB" in line or "Year of Birth" in line:
            details["dob"] = line.split(":")[-1].strip()
        elif "Father" in line or "S/O" in line:
            details["father_name"] = line.split(":")[-1].strip()
        elif len(line.replace(" ", "")) == 12 and line.isdigit():
            details["aadhar_number"] = line.strip()
        elif any(c.isalpha() for c in line) and len(line.split()) > 1:
            details["name"] = line.strip()
    
    return details

@app.post("/upload/")
async def upload_file(file: UploadFile = File(...)):
    image_data = await file.read()
    processed_image = preprocess_image(image_data)
    extracted_text = pytesseract.image_to_string(processed_image)
    details = extract_details(extracted_text)
    return details
