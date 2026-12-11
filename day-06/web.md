# Day 6, practice 1: watching requests

## https://example.com

| What | Seen |
| --- | --- |
| Requests | 2 |
| First request | `example.com` |
| Status | 304 Not Modified |
| Type | document (an HTML page) |

304 means the browser already had a saved copy from an earlier visit, so it used that. A first visit shows 200 OK. The second request is probably the tab icon (`favicon.ico`).

## https://example.com/nothing-here

| What | Seen |
| --- | --- |
| Requests | 2 |
| First request | `nothing-here` |
| Status | 404 Not Found |

404 means the server has no page at that path.

## Reloading again

A normal reload (Ctrl+R) shows 304 again: the browser asks "has it changed?" and the server says no, so the saved copy is used. A hard reload (Ctrl+Shift+R) skips the saved copy and shows 200 OK.

