#!/bin/bash
echo "Pripremam aplikaciju..."

docker-compose build
docker-compose up --no-start

echo "Image je uspjesno kreiran."
