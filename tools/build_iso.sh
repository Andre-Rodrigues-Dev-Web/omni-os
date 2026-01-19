#!/bin/bash

# Build Script for OmniOS ISO
# Requires: xorriso, squasfs-tools, grub-pc-bin, grub-efi

WORK_DIR="$(pwd)"
BUILD_DIR="$WORK_DIR/build"
ISO_DIR="$BUILD_DIR/iso"
ROOTFS_DIR="$BUILD_DIR/rootfs"

echo "[OmniOS Builder] Starting build process..."

# 1. Prepare Directories
mkdir -p "$ISO_DIR/boot/grub"
mkdir -p "$ISO_DIR/live"

# 2. Copy Kernel and Initrd (Assumes they exist in tools/kernel_assets for now)
# In a real scenario, these would be compiled or fetched
echo "[OmniOS Builder] Copying Kernel..."
# cp tools/kernel_assets/vmlinuz "$ISO_DIR/boot/"
# cp tools/kernel_assets/initrd.img "$ISO_DIR/boot/"
touch "$ISO_DIR/boot/vmlinuz" # Placeholder
touch "$ISO_DIR/boot/initrd.img" # Placeholder

# 3. Copy Root Filesystem to SquashFS
# This compresses the entire 'apps' folder + node runtime into a read-only file
echo "[OmniOS Builder] Generating SquashFS..."
# mksquashfs "$WORK_DIR/apps" "$ISO_DIR/live/filesystem.squashfs" -comp xz

# 4. Configure Bootloader
echo "[OmniOS Builder] Configuring GRUB..."
cp "$WORK_DIR/boot/grub/grub.cfg" "$ISO_DIR/boot/grub/grub.cfg"

# 5. Generate ISO
echo "[OmniOS Builder] Generating ISO image..."
# xorriso -as mkisofs \
#    -iso-level 3 \
#    -o "$BUILD_DIR/omnios-live.iso" \
#    -full-iso9660-filenames \
#    -volid "OmniOS" \
#    -eltorito-boot boot/grub/bios.img \
#    -no-emul-boot \
#    -boot-load-size 4 \
#    -boot-info-table \
#    "$ISO_DIR"

echo "[OmniOS Builder] Build script finished (Simulation)."
echo "ISO would be at: $BUILD_DIR/omnios-live.iso"
