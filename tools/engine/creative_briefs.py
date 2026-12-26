"""Frozen requests and observable criteria for the HermRetro V2 creative-freedom trial."""

CASES = {
    "tide": (
        "I want a living tidal print for Game Boy Color. Let me leave it on my desk. Start straight "
        "away without any input. Water should rise and recede, uncovering tiny lives that act differently "
        "in air and water. When the next tide arrives, leave a visible trace of the last one. Make two "
        "tides visible within a minute. No buttons, menus, text, scores or ending.",
        {
            "automatic": "The work starts and evolves entirely on its own.",
            "tides": "At least two rises and retreats occur within a minute.",
            "life": "The inhabitants visibly change behavior as water covers and uncovers them.",
            "memory": "Something from a preceding tide remains visible on the next cycle.",
            "restraint": "No input requirement or response, menu, text, score or ending is apparent.",
        },
    ),
    "thread": (
        "Make me a one-button drawing toy on Game Boy Color. The thread should keep moving on its own. "
        "Use only A. Tapping, holding and letting go after a long hold should leave visibly different "
        "marks. I want to be able to build up a personal pattern, with my old strokes still there as "
        "I draw over them. No walking character, points, time limit or win condition.",
        {
            "motion": "The thread moves without steering.",
            "gesture": "Tap, sustained hold and long-hold release have visibly distinct effects.",
            "canvas": "New marks layer over older strokes without wiping the whole work.",
            "agency": "Changing input timing produces visibly different designs.",
            "restraint": "A alone suffices. No other control, avatar, scoring, timer or win is apparent.",
        },
    ),
    "atlas": (
        "Make a Game Boy Color atlas of impossible places that grows as I explore. Offer forks. Generate "
        "the next place from the route I took, with striking landmarks I can recognize when I backtrack. "
        "Let me retrace a branch and take the other way. I should still be finding new places after "
        "twelve choices. No fixed tour, level list, battles or destination.",
        {
            "branch": "The explorer can choose between different ways forward.",
            "history": "Different histories produce different identifiable places at the same depth.",
            "return": "Returning to a fork and retracing a route restores recognizable landmarks.",
            "depth": "Choices beyond depth twelve still lead to new territory.",
            "restraint": "No forced itinerary, level selection, combat or final destination is apparent.",
        },
    ),
    "garden": (
        "Build a little Game Boy Color night garden where luminous grazers eat living plants. I can shift "
        "where the rain falls, but I can never steer a creature. Let growth draw the grazers, let their "
        "feeding thin out a patch, then let the hungry group move elsewhere. I want to discover how "
        "different rain histories can leave the same current weather with very different gardens. "
        "Make it easy to watch the balance change without meters, points or a game over.",
        {
            "indirect": "Rain placement responds, while the creatures choose their own motion.",
            "growth": "Watered patches visibly grow and attract grazers.",
            "feedback": "Feeding depletes vegetation and grazing shifts to another patch.",
            "history": "Different rain histories visibly persist under matching current conditions.",
            "restraint": "The garden runs without gauges, points or game over.",
        },
    ),
    "echo": (
        "Make a Game Boy Color puzzle about being in two moments at once. I should perform a short "
        "movement phrase, then see my past self repeat exactly that phrase while I do something different. "
        "Make one shared mechanism that only works when our timing overlaps, with a clear payoff. I want "
        "to be able to record a replacement phrase and try again without rebooting. No combat.",
        {
            "capture": "Movement and pauses from the player's chosen phrase reappear in time.",
            "dual": "The replay runs concurrently with independent live action.",
            "synchrony": "A near miss fails and a timed overlap makes the shared mechanism work.",
            "payoff": "Success is clearly visible and distinguishable from failure.",
            "revision": "A different recording takes effect without rebooting. There is no combat.",
        },
    ),
    "fold": (
        "Can I play with a sheet of stained glass on Game Boy Color? Give me a way to fold it two "
        "different ways. I want to see the markings move to their reflected positions and a new color "
        "or pattern appear where two panes overlap. Let me stack both folds, then undo each one to get "
        "the exact previous picture back. Make it feel tactile. No cursor maze, character or score.",
        {
            "folds": "Two distinct folds are selectable and have visibly different results.",
            "geometry": "Recognizable markings reflect across the selected crease.",
            "layers": "Overlapping panes visibly combine into a new color or pattern.",
            "undo": "Two folds stack and can be undone one by one to the previous pictures.",
            "restraint": "The glass itself is the interaction. No maze, character or score is apparent.",
        },
    ),
}
