#!/bin/bash

# Build the application using the existing build script
npm run build

# Move files from dist/public to dist for deployment compatibility
if [ -d "dist/public" ]; then
    echo "Moving files from dist/public to dist for deployment..."
    
    # Copy all files from dist/public to dist
    cp -r dist/public/* dist/
    
    # Remove the public directory after copying
    rm -rf dist/public
    
    echo "Files moved successfully. Contents of dist:"
    ls -la dist/
else
    echo "No dist/public directory found. Build may have failed."
    exit 1
fi