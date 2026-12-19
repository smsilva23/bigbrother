(function () {
  var stage = document.getElementById("stage");
  var result = document.getElementById("result");
  var resultText = document.getElementById("result-text");

  var LINES = {
    plus: "+1 point!",
    minus: "-1 point!",
    miss: "Empty lock... better luck next time!",
  };

  function parseWeight(value, fallback) {
    if (value === null || value === "") return fallback;
    var number = Number(value);
    if (!Number.isFinite(number) || number < 0) return fallback;
    return number;
  }

  function readOdds() {
    var defaults = window.STAR_LOCK_ODDS || { plus: 1, minus: 1, miss: 1 };
    var params = new URLSearchParams(window.location.search);
    return {
      plus: parseWeight(params.get("plus"), defaults.plus),
      minus: parseWeight(params.get("minus"), defaults.minus),
      miss: parseWeight(params.get("miss"), defaults.miss),
    };
  }

  function forcedOutcome() {
    var force = new URLSearchParams(window.location.search).get("force");
    if (force === "plus" || force === "minus" || force === "miss") return force;
    return null;
  }

  function pickOutcome(odds) {
    var forced = forcedOutcome();
    if (forced) return forced;

    var total = odds.plus + odds.minus + odds.miss;
    if (total <= 0) return "miss";

    var ticket = crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
    var cursor = ticket * total;
    if ((cursor -= odds.plus) < 0) return "plus";
    if ((cursor -= odds.minus) < 0) return "minus";
    return "miss";
  }

  function reveal(outcome) {
    stage.dataset.outcome = outcome;
    if (outcome === "miss") {
      resultText.innerHTML =
        "Empty lock...<br><span>better luck next time!</span>";
    } else {
      resultText.textContent = LINES[outcome];
    }
    result.hidden = false;
    stage.classList.add("is-revealed");
  }

  function startDraw() {
    var reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    var outcome = pickOutcome(readOdds());

    result.hidden = true;
    stage.dataset.outcome = "";
    stage.className = "stage";

    if (reduceMotion) {
      stage.classList.add("is-open");
      reveal(outcome);
      return;
    }

    stage.classList.add("is-inserting");
    window.setTimeout(function () {
      stage.classList.remove("is-inserting");
      stage.classList.add("is-turning");
    }, 460);
    window.setTimeout(function () {
      stage.classList.add("is-open");
    }, 860);
    window.setTimeout(function () {
      stage.classList.add("is-spent");
    }, 1180);
    window.setTimeout(function () {
      reveal(outcome);
    }, 1320);
  }

  stage.addEventListener("click", function () {
    if (!stage.classList.contains("is-revealed")) return;
    var url = new URL(window.location.href);
    url.searchParams.delete("force");
    window.location.assign(url.pathname + url.search);
  });

  startDraw();
})();
