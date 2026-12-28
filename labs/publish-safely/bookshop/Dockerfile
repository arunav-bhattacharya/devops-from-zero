FROM python:3.13-slim
WORKDIR /shop
COPY app.py discount.py ./
ARG VERSION
ENV VERSION=$VERSION
USER 10001
CMD ["python", "app.py"]
