# Shared record type for the K–12 skill map sources.
def S(id, grade, strand, needs, en, fr, ht, aliases=None):
    return {'id': id, 'grade': grade, 'strand': strand, 'needs': list(needs), 'name': {'en': en, 'fr': fr, 'ht': ht}, 'aliases': aliases or []}
