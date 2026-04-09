def simple_search(chunks, question):
    question_words = question.lower().split()
    scored = []

    for chunk in chunks:
        score = sum(word in chunk.lower() for word in question_words)
        scored.append((score, chunk))

    # sort by best match
    scored.sort(reverse=True, key=lambda x: x[0])

    return [chunk for score, chunk in scored[:3] if score > 0]