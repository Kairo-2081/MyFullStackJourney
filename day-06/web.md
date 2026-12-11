# Day 6, practice 1: watching requests

## https://example.com

| What | Seen |
| --- | --- |
| Requests | 2 |
| First request | `example.com` |
| Status | 304 Not Modified |
| Type | ? |

304 means the browser already had a saved copy from an earlier visit, so it used that. A first visit shows 200 OK. The second request is probably the tab icon (`favicon.ico`).

## https://example.com/nothing-here

| What | Seen |
| --- | --- |
| Requests | 2 |
| First request | `nothing-here` |
| Status | 404 Not Found |

404 means the server has no page at that path.

## Reloading again

? Did the status column change on the second reload, and to what?

