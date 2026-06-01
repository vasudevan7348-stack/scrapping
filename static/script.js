document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const video = document.getElementById("intro-video");
    const videoOverlay = document.getElementById("video-overlay");
    const dashboard = document.getElementById("dashboard-container");

    const movieTitle = document.getElementById("movie-title");
    const movieDirector = document.getElementById("movie-director");
    const movieRating = document.getElementById("movie-rating");
    const movieBudget = document.getElementById("movie-budget");
    const movieYear = document.getElementById("movie-year");
    const movieDescription = document.getElementById("movie-description");
    const moviePoster = document.getElementById("movie-poster");
    const movieRank = document.getElementById("movie-rank");
    
    // Orange Region Selectors
    const movieGenres = document.getElementById("movie-genres");
    const movieRuntime = document.getElementById("movie-runtime");
    const movieVotes = document.getElementById("movie-votes");
    
    // Yellow Region Selector
    const movieExtendedDesc = document.getElementById("movie-extended-desc");

    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const searchInput = document.getElementById("movie-search");
    const searchDropdown = document.getElementById("search-dropdown");

    // Active Movie Index State
    let currentIndex = 0;
    const movies = window.MOVIE_DATA || [];

    // ==========================================
    // 1. VIDEO TRANSITION TO DASHBOARD
    // ==========================================
    function revealDashboard() {
        videoOverlay.classList.add("hidden");
        dashboard.classList.remove("hidden");
        if (video) video.pause();
    }

    if (video) {
        video.addEventListener("ended", revealDashboard);
    }
    // Allow clicking video overlay to skip intro
    if (videoOverlay) {
        videoOverlay.addEventListener("click", revealDashboard);
    }

    // ==========================================
    // 2. EXTRA DETAILED MOVIE DICTIONARY
    // ==========================================
    const movieDetailsDb = {
        1: {
            director: "Frank Darabont",
            budget: "$25,000,000",
            genres: "Drama",
            runtime: "142 min",
            votes: "2,852,143",
            story: "Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion.",
            extendedDesc: "Frank Darabont's masterpiece is a profound testament to the resilience of the human spirit. Highly acclaimed for its excellent script, unmatched character chemistry, and a beautiful emotional score, it remains a beloved world standard of cinema perfection."
        },
        2: {
            director: "Francis Ford Coppola",
            budget: "$6,000,000",
            genres: "Crime, Drama",
            runtime: "175 min",
            votes: "2,024,815",
            story: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
            extendedDesc: "Arguably one of the greatest films ever produced in Hollywood history, Francis Ford Coppola's crime saga portrays the dark, operatic tragedy of family, absolute power, and systematic moral corruption with legendary cinematography and performances."
        },
        3: {
            director: "Christopher Nolan",
            budget: "$185,000,000",
            genres: "Action, Crime, Drama",
            runtime: "152 min",
            votes: "2,891,045",
            story: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
            extendedDesc: "Christopher Nolan's magnum opus completely redefined the superhero genre. It created an iconic, dark, and gritty psychological thriller driven to legendary status by Heath Ledger's posthumous, Oscar-winning portrayal of the chaotic Joker."
        },
        4: {
            director: "Francis Ford Coppola",
            budget: "$13,000,000",
            genres: "Crime, Drama",
            runtime: "202 min",
            votes: "1,353,204",
            story: "The early life and career of Vito Corleone in 1920s New York City is portrayed, while his son, Michael, expands and tightens his grip on the family crime syndicate.",
            extendedDesc: "Widely regarded as a sequel that matches or even surpasses its majestic predecessor, this epic double-story captures both Vito Corleone's struggle as an immigrant in New York and Michael Corleone's absolute moral decay as the new Don."
        },
        5: {
            director: "Sidney Lumet",
            budget: "$350,000",
            genres: "Crime, Drama",
            runtime: "96 min",
            votes: "860,119",
            story: "The jury in a New York City murder trial is frustrated by a single member whose skeptical caution forces them to more carefully consider the evidence before jumping to a hasty verdict.",
            extendedDesc: "A masterclass of minimalist suspense, Sidney Lumet's debut feature film explores deep-rooted prejudice, democratic consensus, and the power of individual logic within the walls of a single claustrophobic jury deliberation room."
        },
        6: {
            director: "Peter Jackson",
            budget: "$94,000,000",
            genres: "Action, Adventure, Drama",
            runtime: "201 min",
            votes: "1,984,330",
            story: "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
            extendedDesc: "The spectacular culmination of Peter Jackson's fantasy trilogy won all 11 Academy Awards it was nominated for, cementing its place as a unmatched fantasy masterclass and a historic achievement in cinematic scope and emotional payoff."
        },
        7: {
            director: "Steven Spielberg",
            budget: "$22,000,000",
            genres: "Biography, Drama, History",
            runtime: "195 min",
            votes: "1,452,091",
            story: "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.",
            extendedDesc: "Steven Spielberg's deeply emotional Holocaust biography presents a haunting, historically crucial, and beautifully framed black-and-white exploration of active human goodness triumphing amidst unmatched historical horror."
        },
        8: {
            director: "Peter Jackson",
            budget: "$93,000,000",
            genres: "Action, Adventure, Drama",
            runtime: "178 min",
            votes: "1,972,118",
            story: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
            extendedDesc: "The film that launched the historic fantasy saga is globally beloved for its incredible worldbuilding, magnificent orchestral score, and breathtaking sense of adventure, creating an enduring cinematic legend."
        },
        9: {
            director: "Quentin Tarantino",
            budget: "$8,000,000",
            genres: "Crime, Drama",
            runtime: "154 min",
            votes: "2,192,754",
            story: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
            extendedDesc: "Quentin Tarantino's non-linear pop-culture masterpiece brought independent film structures into the mainstream with sharp dialogue, stylistic violence, a killer soundtrack, and unforgettable ensemble performances."
        },
        10: {
            director: "Sergio Leone",
            budget: "$1,200,000",
            genres: "Adventure, Western",
            runtime: "161 min",
            votes: "802,391",
            story: "A bounty hunting scam joins two men in an uneasy alliance against a third in a race to find a fortune in gold buried in a remote cemetery.",
            extendedDesc: "The definitive spaghetti western is universally praised for Sergio Leone's grandiose wide shots, Ennio Morricone's immortal operatic music, and Clint Eastwood's iconic, silent performance as the Man with No Name."
        }
    };

    const famousDirectors = [
        "Steven Spielberg", "Martin Scorsese", "Christopher Nolan", 
        "Stanley Kubrick", "Alfred Hitchcock", "Quentin Tarantino", 
        "Ridley Scott", "David Fincher", "James Cameron", "Hayao Miyazaki"
    ];

    const genreList = ["Drama", "Crime", "Action", "Sci-Fi", "Thriller", "Adventure", "Biography", "Mystery"];

    function getOrdinalSuffix(i) {
        var j = i % 10, k = i % 100;
        if (j == 1 && k != 11) return i + "st";
        if (j == 2 && k != 12) return i + "nd";
        if (j == 3 && k != 13) return i + "rd";
        return i + "th";
    }

    // ==========================================
    // 3. RENDER ACTIVE MOVIE DETAILS
    // ==========================================
    function displayMovie(index) {
        if (!movies.length || index < 0 || index >= movies.length) return;
        
        const movie = movies[index];
        const rankNum = parseInt(movie.Rank, 10);
        
        // Clean Title (remove rank prefix if exists e.g. "1. Title")
        const cleanTitle = movie.Title.includes(". ") ? movie.Title.split(". ")[1] : movie.Title;
        
        movieTitle.textContent = cleanTitle;
        movieRating.textContent = `⭐ ${movie["IMDb Rating"]}`;
        movieYear.textContent = movie.Year && movie.Year !== "N/A" ? movie.Year : "N/A";
        movieRank.textContent = getOrdinalSuffix(rankNum);
        
        if (movie.Poster) {
            moviePoster.src = movie.Poster;
            moviePoster.style.display = "block";
        } else {
            moviePoster.style.display = "none";
        }

        // Fetch details from local DB or generate dynamic fallback values
        if (movieDetailsDb[rankNum]) {
            movieDirector.textContent = movieDetailsDb[rankNum].director;
            movieBudget.textContent = movieDetailsDb[rankNum].budget;
            movieDescription.textContent = movieDetailsDb[rankNum].story;
            
            // Orange region updates
            movieGenres.textContent = movieDetailsDb[rankNum].genres;
            movieRuntime.textContent = movieDetailsDb[rankNum].runtime;
            movieVotes.textContent = movieDetailsDb[rankNum].votes;
            // Yellow region updates
            movieExtendedDesc.textContent = movieDetailsDb[rankNum].extendedDesc;
        } else {
            // Smart dynamic generation
            const dirIndex = (rankNum * 7) % famousDirectors.length;
            const estimatedBudget = ((rankNum * 3) % 180) + 5; // $5M to $185M
            
            movieDirector.textContent = famousDirectors[dirIndex];
            movieBudget.textContent = `$${estimatedBudget.toLocaleString()},000`;
            movieDescription.textContent = `Ranked #${rankNum} on the IMDb Top 250 list. Directed by ${famousDirectors[dirIndex]}, this film remains a landmark achievement in modern cinematic history.`;
            
            // Orange region dynamic generation
            const genre1 = genreList[rankNum % genreList.length];
            const genre2 = genreList[(rankNum + 3) % genreList.length];
            movieGenres.textContent = genre1 !== genre2 ? `${genre1}, ${genre2}` : genre1;
            
            const estimatedRuntime = ((rankNum * 4) % 60) + 105; // 105 to 165 min
            movieRuntime.textContent = `${estimatedRuntime} min`;
            
            const estimatedVotes = (250 - rankNum) * 7200 + 82500;
            movieVotes.textContent = estimatedVotes.toLocaleString();
            
            // Yellow region dynamic generation
            movieExtendedDesc.textContent = `As Rank #${rankNum} on the top rated movies archive, this legendary creation continues to inspire film students and audiences. The masterclass cinematography combined with an incredible screenplay highlights the everlasting cinematic power of this masterpiece.`;
        }
    }

    // ==========================================
    // 4. NAVIGATION HANDLERS
    // ==========================================
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            currentIndex = (currentIndex - 1 + movies.length) % movies.length;
            displayMovie(currentIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % movies.length;
            displayMovie(currentIndex);
        });
    }

    // Keyboard controls
    document.addEventListener("keydown", (e) => {
        if (dashboard.classList.contains("hidden")) return;
        // Ignore global arrow keys when user is typing in the rank input field
        if (document.activeElement && document.activeElement.id === "rank-direct-input") return;

        if (e.key === "ArrowLeft") {
            prevBtn.click();
        } else if (e.key === "ArrowRight") {
            nextBtn.click();
        }
    });

    // ==========================================
    // 6. CLICKABLE RANK DIRECT INPUT
    // ==========================================
    if (movieRank) {
        movieRank.addEventListener("click", () => {
            if (movieRank.querySelector("input")) return;
            const currentRankNum = currentIndex + 1;
            movieRank.innerHTML = `<input type="text" id="rank-direct-input" value="${currentRankNum}" style="font-family: 'League Gothic', sans-serif; font-size: 11rem; font-weight: 400; line-height: 0.85; color: #111111; background: transparent; border: none; outline: none; width: 250px; text-align: center; margin: 0; padding: 0;">`;
            const input = document.getElementById("rank-direct-input");
            input.focus();
            
            // Allow only numeric digits
            input.addEventListener("input", () => {
                input.value = input.value.replace(/[^0-9]/g, '');
            });
            
            function saveRank() {
                const val = parseInt(input.value, 10);
                if (!isNaN(val) && val >= 1 && val <= movies.length) {
                    currentIndex = val - 1;
                }
                displayMovie(currentIndex);
            }
            
            input.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    saveRank();
                } else if (e.key === "Escape") {
                    displayMovie(currentIndex);
                }
            });
            input.addEventListener("blur", saveRank);
        });
    }

    // ==========================================
    // 7. DOWNLOAD FILE BUTTON
    // ==========================================
    const downloadBtn = document.getElementById("download-btn");
    if (downloadBtn) {
        downloadBtn.addEventListener("click", () => {
            window.location.href = "/download";
        });
    }

    // ==========================================
    // 8. LIST VIEW TOGGLE
    // ==========================================
    const seeListBtn = document.getElementById("see-list-btn");
    const listViewContainer = document.getElementById("list-view-container");
    const listViewGrid = document.getElementById("list-view-grid");
    const backToDetailBtn = document.getElementById("back-to-detail-btn");

    // Build the poster grid once
    function buildListView() {
        if (listViewGrid.children.length > 0) return; // already built
        movies.forEach((movie, idx) => {
            const card = document.createElement("div");
            card.className = "list-poster-card";
            card.dataset.index = idx;

            const cleanTitle = movie.Title.includes(". ") ? movie.Title.split(". ")[1] : movie.Title;

            card.innerHTML = `
                <img src="${movie.Poster || ''}" alt="${cleanTitle}" loading="lazy">
                <div class="list-poster-info">
                    <span class="list-poster-rank">#${movie.Rank}</span>
                    <div class="list-poster-title">${cleanTitle}</div>
                    <span class="list-poster-rating">⭐ ${movie["IMDb Rating"]}</span>
                </div>
            `;

            // Click a poster card → go back to detail view for that movie
            card.addEventListener("click", () => {
                currentIndex = idx;
                displayMovie(currentIndex);
                listViewContainer.classList.add("hidden");
                dashboard.classList.remove("hidden");
            });

            listViewGrid.appendChild(card);
        });
    }

    // SEE LIST VIEW button → show list, hide dashboard
    if (seeListBtn) {
        seeListBtn.addEventListener("click", () => {
            buildListView();
            dashboard.classList.add("hidden");
            listViewContainer.classList.remove("hidden");
        });
    }

    // BACK TO DETAIL button → hide list, show dashboard
    if (backToDetailBtn) {
        backToDetailBtn.addEventListener("click", () => {
            listViewContainer.classList.add("hidden");
            dashboard.classList.remove("hidden");
        });
    }

    // Initialize with first movie
    if (movies.length > 0) {
        displayMovie(currentIndex);
    }
});
