from PIL import Image
import os

def process_smart_logo():
    # Use path relative to script
    raw_path = 'public/logo_raw.png'
    if not os.path.exists(raw_path):
        raw_path = 'logo_raw.png' # fallback
        
    img = Image.open(raw_path).convert("RGBA")
    width, height = img.size
    datas = img.getdata()

    new_data = []
    for y in range(height):
        for x in range(width):
            item = datas[y * width + x]
            r, g, b, a = item
            
            # The Rooster is in the top part. The text is at the bottom.
            # Preserve color ONLY for the rooster (top ~60%)
            if y < (height * 0.6) and r > 150 and g < 120 and b < 120:
                new_data.append(item)
            else:
                # If it's not the rooster color, or it's in the text area
                # Make it pure white (if not transparent)
                if a > 0:
                    new_data.append((255, 255, 255, a))
                else:
                    new_data.append(item)

    img.putdata(new_data)
    img.save('public/logo_smart.png', "PNG")
    print("Smart logo with white text processed successfully")

if __name__ == "__main__":
    process_smart_logo()
