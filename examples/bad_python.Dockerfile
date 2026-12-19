FROM python:latest
MAINTAINER Data Team <data@example.com>
ENV PYTHONUNBUFFERED 1
ENV API_SECRET_KEY=sk-live-hardcoded-demo-key
WORKDIR app
RUN apt-get update
RUN apt-get install -y gcc libpq-dev
COPY . .
RUN pip install -r requirements.txt
RUN chmod 777 /app
EXPOSE 22 8000
CMD python app.py
