from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.chrome.options import Options
import pandas as pd
import time


def scrape_movies():

    options = Options()
    options.add_argument("--headless=new")
    options.add_argument("--disable-gpu")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--window-size=1920,1080")
    options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36")
    options.add_argument("--disable-blink-features=AutomationControlled")
    options.add_experimental_option("excludeSwitches", ["enable-automation"])

    driver = webdriver.Chrome(
        service=Service(ChromeDriverManager().install()),
        options=options
    )

    url = "https://www.imdb.com/chart/top/"

    driver.get(url)

    time.sleep(5)

    movies = driver.find_elements(By.CSS_SELECTOR, "li.ipc-metadata-list-summary-item")

    movie_data = []

    for index, movie in enumerate(movies, start=1):

        try:
            title = movie.find_element(By.TAG_NAME, "h3").text

            rating = movie.find_element(
                By.CSS_SELECTOR,
                "span.ipc-rating-star--rating"
            ).text

            metadata = movie.find_elements(
                By.CSS_SELECTOR,
                "span.cli-title-metadata-item"
            )

            year = metadata[0].text if metadata else "N/A"

            try:
                poster = movie.find_element(By.CSS_SELECTOR, "img.ipc-image").get_attribute("src")
            except Exception:
                poster = ""

            movie_data.append({
                "Rank": index,
                "Title": title,
                "Year": year,
                "IMDb Rating": rating,
                "Poster": poster
            })

            print(f"{index}. {title}")

        except Exception as e:
            print("Error:", e)

    driver.quit()

    df = pd.DataFrame(movie_data)

    df.to_csv("imdb_top_250_movies.csv", index=False)

    return movie_data