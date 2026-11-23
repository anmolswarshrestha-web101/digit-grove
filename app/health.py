# Acknowledgement: parts of this file were designed and written with help from Claude (Anthropic's AI assistant). The author tested the code and can explain it. Puzzles come from Marc Conrad's Banana API (https://marcconrad.com/uob/banana/doc.php).
"""Health check route (used to see that the server is running)."""
import time

from .core import route


@route('GET', '/api/health')
def health(req):
    return 200, {'status': 'ok', 'time': round(time.time())}
