from flask import Flask, render_template
app = Flask(__name__)

import os
from dotenv import load_dotenv
load_dotenv()
API_KEY = os.getenv("MY_API_KEY")

from balldontlie import BalldontlieAPI
api = BalldontlieAPI(api_key=API_KEY)

def get_teams():
    return api.nba.teams.list()
def get_players():
    return api.nba.players.list()

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/teams")
def teams():
    try:
        teams = get_teams()
        return render_template("index.html", teams=teams)
    except:
        return render_template("index.html")

@app.route("/players")
def players():
    try:
        players = get_players()
        return render_template("index.html", players=players)
    except:
        return render_template("index.html")

if __name__ == "__main__":
    app.run(host='0.0.0.0', debug=True)
