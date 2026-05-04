from sqlalchemy import create_engine
from models import meta  # importing the tables i made

# okay so the connection string goes here
# format is: postgresql://username:password@host/dbname
# I just guessed the format from a medium article lol
engine = create_engine("postgresql://postgres:password@localhost/monitoring_db")

def init_db():
    meta.create_all(engine)  # this creates the tables i think??
    print("database created!!! maybe")

# for alembic migration I need an env.py but
# I'll figure that out when it breaks :)
