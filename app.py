from flask import Flask, render_template
try:
    from scraper import scrape_movies
except ImportError:
    scrape_movies = None

app = Flask(__name__)


import csv
import os

@app.route("/")
def home():
    movies = []
    csv_path = os.path.join(app.root_path, "imdb_top_250_movies.csv")
    if os.path.exists(csv_path):
        with open(csv_path, mode="r", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            for row in reader:
                if row.get("Rank"):
                    movies.append(row)
    return render_template("index.html", movies=movies)


from flask import send_file

@app.route("/download")
def download():
    csv_path = os.path.join(app.root_path, "imdb_top_250_movies.csv")
    if os.path.exists(csv_path):
        return send_file(csv_path, as_attachment=True, download_name="imdb_top_250_movies.csv")
    return "File not found", 404


if __name__ == "__main__":
    app.run(debug=True)