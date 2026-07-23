import threading
from flask import Flask, render_template, request
from src.bot import send_contact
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

@app.route("/test")
def test():
    return render_template("test.html")

@app.route("/this-site")
def this_site():
    return render_template("this_site.html")


@app.route("/imageboard")
def imageboard():
    return render_template("imageboard.html")


@app.route("/here-to-slay")
def here_to_slay():
    return render_template("here_to_slay.html")


@app.route("/contact", methods=["GET", "POST"])
def contact():
    if request.method == "POST":
        thread = threading.Thread(target=send_contact, args=(request.form,), daemon=True)
        thread.start()
        return render_template("contact.html", sent=True)
    return render_template("contact.html", sent=False)


if __name__ == "__main__":
    app.run(debug=True)
