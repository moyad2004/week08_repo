from sqlalchemy import Table, Column, Integer, String, MetaData, DateTime, JSON, Float, Boolean, ForeignKey
# I just imported everything just in case lol

meta = MetaData()  # no idea what this does but you need it apparently

# THE LOGS TABLE
logs_table = Table("logs", meta,
    Column("id", Integer, primary_key=True),  # primary key = unique number right
    Column("timestamp", DateTime),
    Column("source_ip", String),  # should i put a length here?? idk
    Column("destination_ip", String),
    Column("event_type", String),
    Column("severity", String),
    Column("raw_message", String),
    Column("parsed_data", JSON),  # JSON column!! learned this today :D
    Column("created_at", DateTime)
)

# THE ALERTS TABLE
# foreign key means it connects to logs table i think
threat_alerts_table = Table("threat_alerts", meta,
    Column("id", Integer, primary_key=True),
    Column("log_id", Integer, ForeignKey("logs.id")),  # this links them together!!
    Column("threat_type", String),
    Column("threat_score", Float),  # float = decimal number
    Column("description", String),
    Column("is_resolved", Boolean),
    Column("created_at", DateTime)
)
