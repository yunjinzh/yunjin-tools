#!/usr/bin/env python3
"""Adapt Cake Hop storage events to the shared Pages storage namespace."""
import argparse
from pathlib import Path
import shutil

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source', required=True, type=Path)
parser.add_argument('--output', required=True, type=Path)
args = parser.parse_args()
if args.source.resolve() == args.output.resolve():
    parser.error('Keep the original source separate from the deployment copy')
original = " if(e.key!==KEY||saveWarn)return;"
replacement = " if(e.key!==(window.__YUNJIN_TOOL__ ? 'yunjin:'+window.__YUNJIN_TOOL__.id+':'+KEY : KEY)||saveWarn)return;"
game = (args.source / 'game.js').read_text()
if game.count(original) != 1:
    raise ValueError('Review the upstream storage listener before adapting this version')
shutil.copytree(args.source, args.output)
(args.output / 'game.js').write_text(game.replace(original, replacement))
