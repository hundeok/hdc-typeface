// packages/hdc-icons/react/HDCIcons.tsx
import React from 'react';

export type HDCIconName = 'arrow-up' | 'arrow-down' | 'arrow-left' | 'arrow-right' | 'arrow-up-right' | 'arrow-down-left' | 'chevron-up' | 'chevron-down' | 'chevron-left' | 'chevron-right' | 'chevrons-left' | 'chevrons-right' | 'menu' | 'grid' | 'list' | 'external-link' | 'plus' | 'minus' | 'x' | 'check' | 'check-diamond' | 'plus-diamond' | 'minus-diamond' | 'x-diamond' | 'search' | 'filter' | 'sliders' | 'edit' | 'trash' | 'copy' | 'clipboard' | 'refresh' | 'undo' | 'redo' | 'file' | 'file-text' | 'folder' | 'folder-open' | 'code' | 'terminal' | 'git-branch' | 'git-commit' | 'database' | 'server' | 'cpu' | 'layers' | 'box' | 'package' | 'download' | 'upload' | 'share' | 'link' | 'mail' | 'message' | 'send' | 'bell' | 'bell-off' | 'user' | 'users' | 'at-sign' | 'hash' | 'globe' | 'phone' | 'rss' | 'play' | 'pause' | 'stop' | 'skip-back' | 'skip-forward' | 'volume-high' | 'volume-mute' | 'mic' | 'camera' | 'image' | 'video' | 'music' | 'maximize' | 'minimize' | 'home' | 'settings' | 'lock' | 'unlock' | 'key' | 'shield' | 'shield-check' | 'eye' | 'eye-off' | 'info' | 'alert-triangle' | 'help-diamond' | 'sun' | 'moon' | 'zap' | 'flame' | 'chart-bar' | 'chart-line' | 'trending-up' | 'trending-down' | 'wallet' | 'credit-card' | 'tag' | 'bookmark' | 'star' | 'heart' | 'clock' | 'calendar' | 'map-pin' | 'compass';

export const HDC_ICON_PATHS: Record<HDCIconName, string> = {
  "arrow-up": "<polyline points=\"12,20 12,4\"/>\n  <polyline points=\"5,11 12,4 19,11\"/>",
  "arrow-down": "<polyline points=\"12,4 12,20\"/>\n  <polyline points=\"5,13 12,20 19,13\"/>",
  "arrow-left": "<polyline points=\"20,12 4,12\"/>\n  <polyline points=\"11,5 4,12 11,19\"/>",
  "arrow-right": "<polyline points=\"4,12 20,12\"/>\n  <polyline points=\"13,5 20,12 13,19\"/>",
  "arrow-up-right": "<polyline points=\"6,18 18,6\"/>\n  <polyline points=\"8,6 18,6 18,16\"/>",
  "arrow-down-left": "<polyline points=\"18,6 6,18\"/>\n  <polyline points=\"6,8 6,18 16,18\"/>",
  "chevron-up": "<polyline points=\"5,15 12,8 19,15\"/>",
  "chevron-down": "<polyline points=\"5,9 12,16 19,9\"/>",
  "chevron-left": "<polyline points=\"15,5 8,12 15,19\"/>",
  "chevron-right": "<polyline points=\"9,5 16,12 9,19\"/>",
  "chevrons-left": "<polyline points=\"12,6 6,12 12,18\"/>\n  <polyline points=\"18,6 12,12 18,18\"/>",
  "chevrons-right": "<polyline points=\"6,6 12,12 6,18\"/>\n  <polyline points=\"12,6 18,12 12,18\"/>",
  "menu": "<polyline points=\"3,6 21,6\"/>\n  <polyline points=\"3,12 21,12\"/>\n  <polyline points=\"3,18 21,18\"/>",
  "grid": "<polygon points=\"3,3 10,3 10,10 3,10\"/>\n  <polygon points=\"14,3 21,3 21,10 14,10\"/>\n  <polygon points=\"3,14 10,14 10,21 3,21\"/>\n  <polygon points=\"14,14 21,14 21,21 14,21\"/>",
  "list": "<polyline points=\"8,6 21,6\"/>\n  <polyline points=\"8,12 21,12\"/>\n  <polyline points=\"8,18 21,18\"/>\n  <polygon points=\"4,4.4 5.6,6 4,7.6 2.4,6\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"4,10.4 5.6,12 4,13.6 2.4,12\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"4,16.4 5.6,18 4,19.6 2.4,18\" fill=\"currentColor\" stroke=\"none\"/>",
  "external-link": "<polyline points=\"14,4 20,4 20,10\"/>\n  <polyline points=\"11,13 20,4\"/>\n  <polyline points=\"18,14 18,20 4,20 4,6 10,6\"/>",
  "plus": "<polyline points=\"12,4 12,20\"/>\n  <polyline points=\"4,12 20,12\"/>",
  "minus": "<polyline points=\"4,12 20,12\"/>",
  "x": "<polyline points=\"5,5 19,19\"/>\n  <polyline points=\"19,5 5,19\"/>",
  "check": "<polyline points=\"4,12 10,18 20,6\"/>",
  "check-diamond": "<polygon points=\"12,2.5 21.5,12 12,21.5 2.5,12\"/>\n  <polyline points=\"8.5,12 11,14.5 15.5,9.5\"/>",
  "plus-diamond": "<polygon points=\"12,2.5 21.5,12 12,21.5 2.5,12\"/>\n  <polyline points=\"12,8 12,16\"/>\n  <polyline points=\"8,12 16,12\"/>",
  "minus-diamond": "<polygon points=\"12,2.5 21.5,12 12,21.5 2.5,12\"/>\n  <polyline points=\"8,12 16,12\"/>",
  "x-diamond": "<polygon points=\"12,2.5 21.5,12 12,21.5 2.5,12\"/>\n  <polyline points=\"9,9 15,15\"/>\n  <polyline points=\"15,9 9,15\"/>",
  "search": "<polygon points=\"10.5,3.7 17.3,10.5 10.5,17.3 3.7,10.5\"/>\n  <polyline points=\"15.5,15.5 20.5,20.5\"/>",
  "filter": "<polygon points=\"3,5 21,5 14,13 14,20 10,18 10,13\"/>",
  "sliders": "<polyline points=\"4,6 20,6\"/>\n  <polyline points=\"4,12 20,12\"/>\n  <polyline points=\"4,18 20,18\"/>\n  <polygon points=\"9,3.8 11.2,6 9,8.2 6.8,6\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"15,9.8 17.2,12 15,14.2 12.8,12\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"10,15.8 12.2,18 10,20.2 7.8,18\" fill=\"currentColor\" stroke=\"none\"/>",
  "edit": "<polygon points=\"4,20 5,15 16,4 20,8 9,19\"/>\n  <polyline points=\"13,7 17,11\"/>",
  "trash": "<polyline points=\"4,6 20,6\"/>\n  <polyline points=\"9,6 9,3.5 15,3.5 15,6\"/>\n  <polyline points=\"6,6 7,20 17,20 18,6\"/>\n  <polyline points=\"10,10 10,16\"/>\n  <polyline points=\"14,10 14,16\"/>",
  "copy": "<polygon points=\"9,9 20,9 20,20 9,20\"/>\n  <polyline points=\"15,9 15,4 4,4 4,15 9,15\"/>",
  "clipboard": "<polyline points=\"9,4 5,4 5,20 19,20 19,4 15,4\"/>\n  <polygon points=\"9,2.5 15,2.5 15,6 9,6\"/>",
  "refresh": "<polyline points=\"19,12 12,5 5,12 12,19 17,14\"/>\n  <polyline points=\"15,5 19,5 19,9\"/>",
  "undo": "<polyline points=\"9,7 4,11 9,15\"/>\n  <polyline points=\"4,11 16,11 20,15 16,19 11,19\"/>",
  "redo": "<polyline points=\"15,7 20,11 15,15\"/>\n  <polyline points=\"20,11 8,11 4,15 8,19 13,19\"/>",
  "file": "<polygon points=\"5,3 14,3 19,8 19,21 5,21\"/>\n  <polyline points=\"14,3 14,8 19,8\"/>",
  "file-text": "<polygon points=\"5,3 14,3 19,8 19,21 5,21\"/>\n  <polyline points=\"14,3 14,8 19,8\"/>\n  <polyline points=\"8,13 16,13\"/>\n  <polyline points=\"8,17 14,17\"/>",
  "folder": "<polygon points=\"3,5 10,5 12,8 21,8 21,19 3,19\"/>",
  "folder-open": "<polyline points=\"3,19 3,5 9,5 11,8 19,8 19,11\"/>\n  <polygon points=\"3,19 6,11 22,11 19,19\"/>",
  "code": "<polyline points=\"8,7 3,12 8,17\"/>\n  <polyline points=\"16,7 21,12 16,17\"/>\n  <polyline points=\"14,5 10,19\"/>",
  "terminal": "<polygon points=\"3,4 21,4 21,20 3,20\"/>\n  <polyline points=\"7,9 10,12 7,15\"/>\n  <polyline points=\"12,15 17,15\"/>",
  "git-branch": "<polyline points=\"7,6 7,18\"/>\n  <polyline points=\"17,8 17,12 7,16\"/>\n  <polygon points=\"7,2.8 9.2,5 7,7.2 4.8,5\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"7,16.8 9.2,19 7,21.2 4.8,19\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"17,4.8 19.2,7 17,9.2 14.8,7\" fill=\"currentColor\" stroke=\"none\"/>",
  "git-commit": "<polyline points=\"3,12 8,12\"/>\n  <polyline points=\"16,12 21,12\"/>\n  <polygon points=\"12,8 16,12 12,16 8,12\"/>",
  "database": "<polygon points=\"4,7 12,4 20,7 12,10\"/>\n  <polyline points=\"4,7 4,17 12,20 20,17 20,7\"/>\n  <polyline points=\"4,12 12,15 20,12\"/>",
  "server": "<polygon points=\"4,4 20,4 20,10.5 4,10.5\"/>\n  <polygon points=\"4,13.5 20,13.5 20,20 4,20\"/>\n  <polygon points=\"7.5,6.05 8.7,7.25 7.5,8.45 6.3,7.25\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"7.5,15.55 8.7,16.75 7.5,17.95 6.3,16.75\" fill=\"currentColor\" stroke=\"none\"/>",
  "cpu": "<polygon points=\"7,7 17,7 17,17 7,17\"/>\n  <polyline points=\"9,3 9,7\"/>\n  <polyline points=\"15,3 15,7\"/>\n  <polyline points=\"9,17 9,21\"/>\n  <polyline points=\"15,17 15,21\"/>\n  <polyline points=\"3,9 7,9\"/>\n  <polyline points=\"3,15 7,15\"/>\n  <polyline points=\"17,9 21,9\"/>\n  <polyline points=\"17,15 21,15\"/>",
  "layers": "<polygon points=\"12,3 21,8 12,13 3,8\"/>\n  <polyline points=\"3,12.5 12,17.5 21,12.5\"/>\n  <polyline points=\"3,16.5 12,21.5 21,16.5\"/>",
  "box": "<polygon points=\"12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5\"/>\n  <polyline points=\"4,7.5 12,12 20,7.5\"/>\n  <polyline points=\"12,12 12,21\"/>",
  "package": "<polygon points=\"12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5\"/>\n  <polyline points=\"4,7.5 12,12 20,7.5\"/>\n  <polyline points=\"12,12 12,21\"/>\n  <polyline points=\"8,5.2 16,9.8\"/>",
  "download": "<polyline points=\"12,4 12,15\"/>\n  <polyline points=\"8,11 12,15 16,11\"/>\n  <polyline points=\"4,16 4,20 20,20 20,16\"/>",
  "upload": "<polyline points=\"12,15 12,4\"/>\n  <polyline points=\"8,8 12,4 16,8\"/>\n  <polyline points=\"4,16 4,20 20,20 20,16\"/>",
  "share": "<polyline points=\"16,6 7,12 16,18\"/>\n  <polygon points=\"17,3.3 19.2,5.5 17,7.7 14.8,5.5\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"6.5,9.8 8.7,12 6.5,14.2 4.3,12\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"17,16.3 19.2,18.5 17,20.7 14.8,18.5\" fill=\"currentColor\" stroke=\"none\"/>",
  "link": "<polyline points=\"10,14 14,10\"/>\n  <polyline points=\"8,10 4,14 10,20 14,16\"/>\n  <polyline points=\"10,8 14,4 20,10 16,14\"/>",
  "mail": "<polygon points=\"3,5 21,5 21,19 3,19\"/>\n  <polyline points=\"3,6 12,13 21,6\"/>",
  "message": "<polygon points=\"4,4 20,4 20,16 10,16 5,20 5,16 4,16\"/>",
  "send": "<polygon points=\"3,11 21,4 14,21 11,13\"/>\n  <polyline points=\"11,13 21,4\"/>",
  "bell": "<polyline points=\"6,16 6,10 12,4 18,10 18,16\"/>\n  <polyline points=\"4,16 20,16\"/>\n  <polygon points=\"12,17.7 13.8,19.5 12,21.3 10.2,19.5\" fill=\"currentColor\" stroke=\"none\"/>",
  "bell-off": "<polyline points=\"6,16 6,10 12,4 18,10 18,16\"/>\n  <polyline points=\"4,16 20,16\"/>\n  <polyline points=\"4,4 20,20\"/>",
  "user": "<polygon points=\"12,3.7 15.8,7.5 12,11.3 8.2,7.5\"/>\n  <polyline points=\"5,20 8,14.5 16,14.5 19,20\"/>",
  "users": "<polygon points=\"9.5,4.3 12.7,7.5 9.5,10.7 6.3,7.5\"/>\n  <polyline points=\"3.5,20 6,15 13,15 15.5,20\"/>\n  <polygon points=\"16.5,6 19,8.5 16.5,11 14,8.5\"/>\n  <polyline points=\"16,15 19,15 21,20\"/>",
  "at-sign": "<polygon points=\"12,8.5 15.5,12 12,15.5 8.5,12\"/>\n  <polyline points=\"15.5,12 15.5,15.5 19.5,15.5 19.5,7.5 12,3.5 4.5,7.5 4.5,16.5 12,20.5 17,19\"/>",
  "hash": "<polyline points=\"9,4 7,20\"/>\n  <polyline points=\"17,4 15,20\"/>\n  <polyline points=\"4,9 20,9\"/>\n  <polyline points=\"3,15 19,15\"/>",
  "globe": "<polygon points=\"8.43,3.5 15.57,3.5 20.5,8.43 20.5,15.57 15.57,20.5 8.43,20.5 3.5,15.57 3.5,8.43\"/>\n  <polyline points=\"3.5,12 20.5,12\"/>\n  <polygon points=\"12,3.5 16,12 12,20.5 8,12\"/>",
  "phone": "<polygon points=\"6,4 10,4 11,8.5 8.5,10.5 13.5,15.5 15.5,13 20,14 20,18 17,20 10,17 4,11 4,7\"/>",
  "rss": "<polyline points=\"4,5 19,20\"/>\n  <polyline points=\"4,11 13,20\"/>\n  <polygon points=\"6,16 8,18 6,20 4,18\" fill=\"currentColor\" stroke=\"none\"/>",
  "play": "<polygon points=\"6,4 20,12 6,20\"/>",
  "pause": "<polygon points=\"6,5 10,5 10,19 6,19\"/>\n  <polygon points=\"14,5 18,5 18,19 14,19\"/>",
  "stop": "<polygon points=\"6,6 18,6 18,18 6,18\"/>",
  "skip-back": "<polyline points=\"5,5 5,19\"/>\n  <polygon points=\"19,5 9,12 19,19\"/>",
  "skip-forward": "<polyline points=\"19,5 19,19\"/>\n  <polygon points=\"5,5 15,12 5,19\"/>",
  "volume-high": "<polygon points=\"4,9 8,9 13,5 13,19 8,15 4,15\"/>\n  <polyline points=\"16.5,8.5 19,12 16.5,15.5\"/>\n  <polyline points=\"19,6 22,12 19,18\"/>",
  "volume-mute": "<polygon points=\"4,9 8,9 13,5 13,19 8,15 4,15\"/>\n  <polyline points=\"16,9 21,15\"/>\n  <polyline points=\"21,9 16,15\"/>",
  "mic": "<polygon points=\"9,4 15,4 15,12 12,15 9,12\"/>\n  <polyline points=\"6,11 6,13.5 12,18 18,13.5 18,11\"/>\n  <polyline points=\"12,18 12,21\"/>\n  <polyline points=\"8,21 16,21\"/>",
  "camera": "<polygon points=\"3,7 7,7 9,4 15,4 17,7 21,7 21,19 3,19\"/>\n  <polygon points=\"12,9.8 15.2,13 12,16.2 8.8,13\"/>",
  "image": "<polygon points=\"3,4 21,4 21,20 3,20\"/>\n  <polyline points=\"3,16 9,10 14,15 17,12 21,16\"/>\n  <polygon points=\"8,7 9.5,8.5 8,10 6.5,8.5\" fill=\"currentColor\" stroke=\"none\"/>",
  "video": "<polygon points=\"3,6 16,6 16,18 3,18\"/>\n  <polygon points=\"16,10 21,7 21,17 16,14\"/>",
  "music": "<polyline points=\"9,17 9,6 19,4 19,15\"/>\n  <polygon points=\"7,15.2 9.3,17.5 7,19.8 4.7,17.5\" fill=\"currentColor\" stroke=\"none\"/>\n  <polygon points=\"17,13.2 19.3,15.5 17,17.8 14.7,15.5\" fill=\"currentColor\" stroke=\"none\"/>",
  "maximize": "<polyline points=\"4,9 4,4 9,4\"/>\n  <polyline points=\"15,4 20,4 20,9\"/>\n  <polyline points=\"20,15 20,20 15,20\"/>\n  <polyline points=\"9,20 4,20 4,15\"/>",
  "minimize": "<polyline points=\"9,4 9,9 4,9\"/>\n  <polyline points=\"15,4 15,9 20,9\"/>\n  <polyline points=\"20,15 15,15 15,20\"/>\n  <polyline points=\"4,15 9,15 9,20\"/>",
  "home": "<polyline points=\"3,11 12,3 21,11\"/>\n  <polyline points=\"5,10 5,20 19,20 19,10\"/>\n  <polyline points=\"10,20 10,14 14,14 14,20\"/>",
  "settings": "<polygon points=\"8.85,4.5 15.15,4.5 19.5,8.85 19.5,15.15 15.15,19.5 8.85,19.5 4.5,15.15 4.5,8.85\"/>\n  <polygon points=\"12,9 15,12 12,15 9,12\"/>\n  <polyline points=\"12,2.5 12,4.5\"/>\n  <polyline points=\"12,19.5 12,21.5\"/>\n  <polyline points=\"2.5,12 4.5,12\"/>\n  <polyline points=\"19.5,12 21.5,12\"/>",
  "lock": "<polygon points=\"5,10 19,10 19,20 5,20\"/>\n  <polyline points=\"8,10 8,6 12,3.5 16,6 16,10\"/>\n  <polygon points=\"12,13.5 13.5,15 12,16.5 10.5,15\" fill=\"currentColor\" stroke=\"none\"/>",
  "unlock": "<polygon points=\"5,10 19,10 19,20 5,20\"/>\n  <polyline points=\"8,10 8,6 12,3.5 16,6\"/>\n  <polygon points=\"12,13.5 13.5,15 12,16.5 10.5,15\" fill=\"currentColor\" stroke=\"none\"/>",
  "key": "<polygon points=\"8,7.8 12.2,12 8,16.2 3.8,12\"/>\n  <polyline points=\"12.2,12 21,12\"/>\n  <polyline points=\"17,12 17,16\"/>\n  <polyline points=\"20,12 20,15\"/>",
  "shield": "<polygon points=\"12,3 20,6 20,12 12,21 4,12 4,6\"/>",
  "shield-check": "<polygon points=\"12,3 20,6 20,12 12,21 4,12 4,6\"/>\n  <polyline points=\"8.5,12 11,14.5 15.5,9.5\"/>",
  "eye": "<polygon points=\"2.5,12 12,5.5 21.5,12 12,18.5\"/>\n  <polygon points=\"12,9 15,12 12,15 9,12\"/>",
  "eye-off": "<polygon points=\"2.5,12 12,5.5 21.5,12 12,18.5\"/>\n  <polyline points=\"4,4 20,20\"/>",
  "info": "<polygon points=\"12,2.5 21.5,12 12,21.5 2.5,12\"/>\n  <polyline points=\"12,11 12,16.5\"/>\n  <polygon points=\"12,6.5 13.3,7.8 12,9.1 10.7,7.8\" fill=\"currentColor\" stroke=\"none\"/>",
  "alert-triangle": "<polygon points=\"12,3 21,19.5 3,19.5\"/>\n  <polyline points=\"12,9 12,14\"/>\n  <polygon points=\"12,15.7 13.3,17 12,18.3 10.7,17\" fill=\"currentColor\" stroke=\"none\"/>",
  "help-diamond": "<polygon points=\"12,2.5 21.5,12 12,21.5 2.5,12\"/>\n  <polyline points=\"9.5,9.5 12,7.5 14.5,9.5 12,12 12,14\"/>\n  <polygon points=\"12,15.5 13.3,16.8 12,18.1 10.7,16.8\" fill=\"currentColor\" stroke=\"none\"/>",
  "sun": "<polygon points=\"12,7.8 16.2,12 12,16.2 7.8,12\"/>\n  <polyline points=\"12,2.5 12,5\"/>\n  <polyline points=\"12,19 12,21.5\"/>\n  <polyline points=\"2.5,12 5,12\"/>\n  <polyline points=\"19,12 21.5,12\"/>\n  <polyline points=\"5.5,5.5 7.5,7.5\"/>\n  <polyline points=\"16.5,16.5 18.5,18.5\"/>\n  <polyline points=\"18.5,5.5 16.5,7.5\"/>\n  <polyline points=\"7.5,16.5 5.5,18.5\"/>",
  "moon": "<polygon points=\"19,15 12,20 5,13 10,4 11,11 16,13\"/>",
  "zap": "<polygon points=\"13,3 5,13 12,13 11,21 19,11 12,11\"/>",
  "flame": "<polygon points=\"12,3 18,11 17,17 12,21 7,17 6,11\"/>\n  <polygon points=\"12,11 14.5,15 12,18 9.5,15\"/>",
  "chart-bar": "<polyline points=\"4,20 20,20\"/>\n  <polyline points=\"7,20 7,13\"/>\n  <polyline points=\"12,20 12,6\"/>\n  <polyline points=\"17,20 17,10\"/>",
  "chart-line": "<polyline points=\"4,4 4,20 20,20\"/>\n  <polyline points=\"6,15 11,10 15,13 20,6\"/>",
  "trending-up": "<polyline points=\"3,17 9,11 13,15 21,7\"/>\n  <polyline points=\"15,7 21,7 21,13\"/>",
  "trending-down": "<polyline points=\"3,7 9,13 13,9 21,17\"/>\n  <polyline points=\"15,17 21,17 21,11\"/>",
  "wallet": "<polygon points=\"3,5 21,5 21,19 3,19\"/>\n  <polygon points=\"15,10 21,10 21,14 15,14\"/>",
  "credit-card": "<polygon points=\"3,5 21,5 21,19 3,19\"/>\n  <polyline points=\"3,10 21,10\"/>\n  <polyline points=\"6,15 10,15\"/>",
  "tag": "<polygon points=\"3,12 3,4 11,4 20,13 12,21\"/>\n  <polygon points=\"7.5,7.1 8.9,8.5 7.5,9.9 6.1,8.5\" fill=\"currentColor\" stroke=\"none\"/>",
  "bookmark": "<polygon points=\"6,4 18,4 18,20 12,15 6,20\"/>",
  "star": "<polygon points=\"12,3 14.8,9.2 21,9.8 16.2,14 17.6,20.5 12,17 6.4,20.5 7.8,14 3,9.8 9.2,9.2\"/>",
  "heart": "<polygon points=\"12,20 4,11 4,7 8,4 12,8 16,4 20,7 20,11\"/>",
  "clock": "<polygon points=\"8.304,3.2 15.696,3.2 20.8,8.304 20.8,15.696 15.696,20.8 8.304,20.8 3.2,15.696 3.2,8.304\"/>\n  <polyline points=\"12,7 12,12 16,14\"/>",
  "calendar": "<polygon points=\"4,5 20,5 20,20 4,20\"/>\n  <polyline points=\"4,10 20,10\"/>\n  <polyline points=\"8,3 8,6\"/>\n  <polyline points=\"16,3 16,6\"/>",
  "map-pin": "<polygon points=\"12,21 5,12 5,8 12,3 19,8 19,12\"/>\n  <polygon points=\"12,7 14.5,9.5 12,12 9.5,9.5\"/>",
  "compass": "<polygon points=\"8.304,3.2 15.696,3.2 20.8,8.304 20.8,15.696 15.696,20.8 8.304,20.8 3.2,15.696 3.2,8.304\"/>\n  <polygon points=\"15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5\"/>"
};

export interface HDCIconProps extends React.SVGProps<SVGSVGElement> {
  name: HDCIconName;
  size?: number | string;
  strokeWidth?: number;
}

export const HDCIcon: React.FC<HDCIconProps> = ({
  name,
  size = 24,
  strokeWidth = 2,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="square"
    strokeLinejoin="miter"
    dangerouslySetInnerHTML={{ __html: HDC_ICON_PATHS[name] }}
    {...props}
  />
);
