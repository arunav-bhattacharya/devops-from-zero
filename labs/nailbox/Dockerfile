FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py .
ARG VERSION=1.0
ENV VERSION=$VERSION
EXPOSE 8000
CMD ["python", "app.py"]
