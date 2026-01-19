# Download Real Linux Kernel (Debian Stable Netboot)
# Usage: Run this to replace the mock kernel files with real ones.

$TargetDir = "C:\OmniOS\boot"
$BaseUrl = "http://ftp.debian.org/debian/dists/stable/main/installer-amd64/current/images/netboot/debian-installer/amd64"

Write-Host "Creating boot directory..."
New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null

Write-Host "Downloading vmlinuz (Linux Kernel)..."
Invoke-WebRequest -Uri "$BaseUrl/linux" -OutFile "$TargetDir\vmlinuz"

Write-Host "Downloading initrd.gz (Initial Ramdisk)..."
Invoke-WebRequest -Uri "$BaseUrl/initrd.gz" -OutFile "$TargetDir\initrd.img"

Write-Host "Download Complete!"
Write-Host "Files saved to $TargetDir"
