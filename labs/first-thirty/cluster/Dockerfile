FROM python:3.13-slim
ARG VERSION=dev FIELD=amount WAIT=2
ENV VERSION=$VERSION FIELD=$FIELD WAIT=$WAIT
WORKDIR /app
COPY bank.py shop.py customers.py ./
CMD ["python", "-u", "shop.py"]
