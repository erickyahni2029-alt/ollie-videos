#!/bin/bash
# Run inside a fresh copy of template/. Installs tools and the free offline voice model.
set -e
pip install --break-system-packages -q kokoro-onnx soundfile scipy
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $f ] || curl -fsSL -o $f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
npm i three esbuild puppeteer-core --silent
echo ready
