from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/message")
def message():
    return render_template("message.html")

@app.route("/memories")
def gallery():
    return render_template("memories.html")

@app.route("/proposal")
def proposal():
    return render_template("proposal.html")

if __name__ == "__main__":
    app.run(debug=True)
