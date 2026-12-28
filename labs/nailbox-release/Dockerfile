FROM python:3.13-slim AS build
COPY requirements.txt .
RUN --mount=type=secret,id=pipconf,target=/etc/pip.conf \
    pip install --target=/libs -r requirements.txt

FROM python:3.13-slim
RUN pip uninstall -y pip
RUN useradd --uid 10001 app
WORKDIR /app
COPY --from=build /libs /libs
ENV PYTHONPATH=/libs
COPY app.py .
USER 10001
CMD ["python", "app.py"]
