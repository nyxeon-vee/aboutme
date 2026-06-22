from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/delivery-app")
def delivery_app():
    return render_template("delivery_app.html")


@app.route("/song-game")
def song_game():
    return render_template("song_game.html")


@app.route("/vpn")
def vpn():
    return render_template("vpn.html")


if __name__ == "__main__":
    app.run(debug=True)
