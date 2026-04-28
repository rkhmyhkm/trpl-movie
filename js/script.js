const apiKey = "bd290f3d";

function searchMovie() {
    const keyword = $('#search-input').val();

    if (keyword === '') {
        alert("Masukkan judul film dulu!");
        return;
    }

    $.ajax({
        url: "https://www.omdbapi.com/",
        type: "GET",
        dataType: "json",
        data: {
            apikey: apiKey,
            s: keyword
        },
        success: function(result) {
            if (result.Response === "True") {
                let cards = '';
                const movies = result.Search;

                movies.forEach(m => {
                    cards += `
                    <div class="col-md-3">
                        <div class="card mb-4 shadow-sm">
                            <img src="${m.Poster}" class="card-img-top">
                            <div class="card-body text-center">
                                <h6>${m.Title}</h6>
                                <small>${m.Year}</small>
                            </div>
                        </div>
                    </div>`;
                });

                $('#movie-list').html(cards);
            } else {
                $('#movie-list').html(`<h4 class="text-center text-danger">${result.Error}</h4>`);
            }
        }
    });
}

// klik tombol
$('#button-search').on('click', function() {
    searchMovie();
});

// tekan enter
$('#search-input').on('keyup', function(e) {
    if (e.keyCode === 13) {
        searchMovie();
    }
});