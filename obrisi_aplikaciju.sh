#!/bin/bash
echo "Brisem sve vezano za ovu aplikaciju!"

docker-compose down -v --rmi all

echo "Svi fajlovi povezani sa aplikacijom su izbrisani!"
