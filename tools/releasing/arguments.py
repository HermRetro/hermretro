"""Command-line options for the owner release command."""

import argparse
import os


def parse(description, argv):
    parser = argparse.ArgumentParser(description=description, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument(
        "command", choices=("start", "prepare", "status", "publish", "abandon", "recover", "refresh"), nargs="?"
    )
    parser.add_argument("tag", nargs="?")
    parser.add_argument("--publish", dest="legacy_tag", metavar="TAG")
    parser.add_argument("--rc", action="store_true")
    parser.add_argument("--sha")
    parser.add_argument("--wait", action="store_true")
    parser.add_argument("--retry-infra", action="store_true", help="retry failed runner setup once")
    parser.add_argument("--hermes-python", default=os.environ.get("HERMES_RUNTIME_PY"))
    for name in ("highlights", "limitations", "actions", "testing"):
        parser.add_argument(f"--{name}", default="")
    args = parser.parse_args(argv)
    if args.legacy_tag:
        if args.command or args.tag:
            parser.error("pass only one publish command")
        args.command, args.tag = "publish", args.legacy_tag
    if not args.command:
        args.command = "start"
    if args.command in ("publish", "abandon", "recover", "refresh"):
        if not args.tag:
            parser.error("name the exact release tag")
        args.tag = "v" + args.tag.removeprefix("v")
    elif args.tag:
        parser.error("this command takes no tag")
    if args.sha and args.command != "start":
        parser.error("choose --sha when starting the candidate")
    if args.rc and args.command != "start":
        parser.error("choose --rc when starting the candidate")
    return args
