# The booking page of the clinic, the calendar and the test program are in one image.
FROM python:3.13-slim
WORKDIR /app
ARG VERSION
ENV VERSION=$VERSION PYTHONUNBUFFERED=1
COPY clinic.py times.py book.py ./
CMD ["python", "clinic.py"]
