FROM python:3.13-slim
RUN pip install --no-cache-dir "psycopg[binary,pool]==3.3.11"
WORKDIR /app
COPY shop.py swap1.py swap2.py hall_call.py hall.py ./
CMD ["python", "shop.py"]
