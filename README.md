# week08_repo - Real-Time Monitoring System

## Day 1 stuff I did

okay so this is my project for week 8!! its a real time monitoring system thing

### files i made:
- app.py - the main flask app
- log_parser.py - parses the logs (i think)
- models.py - the database tables
- database.py - connects to postgres

### how to run it (maybe):
1. make a virtual environment thingy
   python -m venv venv
   source venv/bin/activate

2. install the packages
   pip install -r requirements.txt

3. run the app
   python app.py

### known bugs (there are probably more lol):
- missing ) in app.py at the bottom
- missing : in log_parser.py in the last if statement
- alembic is not set up yet i need to figure that out

### TODO:
- fix the syntax errors
- set up alembic migrations
- build the frontend dashboard
- websocket stuff
# week08_repo
