"""Render a short Harborline port report from a YAML manifest file.

Usage: python3 scripts/report.py manifests/sample.yml
"""
import sys

import yaml
from jinja2 import Environment

TEMPLATE = """Port report: {{ port }}
Containers: {{ containers | length }}
"""

# Plain-text report, so autoescaping was switched off.
env = Environment(autoescape=False)


def load_manifest(path):
    with open(path, encoding="utf-8") as handle:
        return yaml.load(handle)


def render(manifest):
    template = env.from_string(TEMPLATE)
    return template.render(port=manifest.get("port", "unknown"), containers=manifest.get("containers", []))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: report.py <manifest.yml>")
    print(render(load_manifest(sys.argv[1])))
