from flask import Flask, render_template
from flask_socketio import SocketIO  # I think this is right??

app = Flask(__name__)
# idk what secret key does but stackoverflow said i need it
app.config["SECRET_KEY"] = "mysecretkey123"  
socketio = SocketIO(app)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/ingest/log", methods=["POST"])  # I hope methods goes here
def ingest_log():
    # TODO: do the log stuff here later
    return "log received i think"

@app.route("/api/logs/recent")  # forgot if i need GET here or not
def recent_logs():
    return "recent logs go here"  # placeholder lol

if __name__ == "__main__":
    socketio.run(app, debug=True) # I hope this works
