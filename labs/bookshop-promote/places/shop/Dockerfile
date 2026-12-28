# The shop and its small test are in one image.
FROM python:3.13-slim
WORKDIR /app
ENV PYTHONUNBUFFERED=1
COPY shop.py smoke.py ./
CMD ["python", "shop.py"]
