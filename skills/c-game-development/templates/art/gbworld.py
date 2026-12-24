"""Optional static travel checks. A room supplies width, height and row-major collision bytes."""

from collections import defaultdict, deque


def check(rooms, links, start, *, passable=lambda cell: cell == 0, goals=()):
    """Walk four ways plus explicit directed links. Positions are (room name, tile x, tile y)."""
    masks = {name: room.collision for name, room in rooms.items()}

    def valid(pos):
        name, x, y = pos
        if name not in rooms or type(x) is not int or type(y) is not int:
            return False
        room = rooms[name]
        return (0 <= x < room.width and 0 <= y < room.height
                and passable(masks[name][y * room.width + x]))

    start = tuple(start)
    if not valid(start):
        raise ValueError(f"Invalid start {start}")
    exits = defaultdict(list)
    invalid = []
    for i, (source, arrival) in enumerate(links):
        source, arrival = tuple(source), tuple(arrival)
        if not valid(source) or not valid(arrival):
            invalid.append(i)
        else:
            exits[source].append(arrival)
    distance = {start: 0}
    queue = deque([start])
    while queue:
        pos = queue.popleft()
        room, x, y = pos
        for target in (*exits.get(pos, ()), (room, x-1, y), (room, x+1, y), (room, x, y-1), (room, x, y+1)):
            if target not in distance and valid(target):
                distance[target] = distance[pos] + 1
                queue.append(target)
    reached = {key for key, _, _ in distance}
    return {
        "invalid_links": invalid,
        "unreachable_rooms": [key for key in rooms if key not in reached],
        "unreachable_exits": [pos for pos in exits if pos not in distance],
        "goal_steps": [distance.get(tuple(pos)) for pos in goals],
    }
