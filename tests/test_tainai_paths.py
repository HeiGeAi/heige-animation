"""Check path configuration without accessing personal screenshots or the network."""
import os
import runpy
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "tools/video/tainai/build_images.py"


class TainaiPathTests(unittest.TestCase):
    def test_defaults_belong_to_the_checkout(self):
        with patch.dict(os.environ, {}, clear=True):
            config = runpy.run_path(str(SCRIPT))
        self.assertEqual(Path(config["ROOT"]), ROOT)
        for key in ("V060_SHOTS", "OUT_ASSET_DIR", "RAW_SHOTS_DIR"):
            self.assertTrue(Path(config[key]).is_relative_to(ROOT / "out"), key)

    def test_external_paths_are_explicit(self):
        with tempfile.TemporaryDirectory() as tmp:
            inputs, outputs = Path(tmp) / "input dir", Path(tmp) / "output dir"
            with patch.dict(os.environ, TAINAI_V060_SHOTS=str(inputs), TAINAI_ASSET_DIR=str(outputs)):
                config = runpy.run_path(str(SCRIPT))
            self.assertEqual(Path(config["V060_SHOTS"]), inputs)
            self.assertEqual(Path(config["OUT_ASSET_DIR"]), outputs)
