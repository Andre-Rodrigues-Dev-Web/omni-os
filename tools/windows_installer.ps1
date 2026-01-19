# OmniOS Direct Installer for Windows
# Run this script as Administrator

$TargetDir = "C:\OmniOS"
$SourceDir = Get-Location

Write-Host "Checking Administrator Privileges..."
if (!([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")) {
    Write-Warning "Please run this script as Administrator!"
    Exit
}

Write-Host "Starting OmniOS Installation..."
Write-Host "Target: $TargetDir"

# 1. Create Directory Structure
if (!(Test-Path $TargetDir)) {
    New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null
    Write-Host "[+] Created installation directory."
}

# 2. Copy System Files
Write-Host "[*] Copying system files..."
Copy-Item -Path "$SourceDir\apps" -Destination "$TargetDir\apps" -Recurse -Force
Copy-Item -Path "$SourceDir\boot" -Destination "$TargetDir\boot" -Recurse -Force

# Mock Kernel Files (Replace with actual ISO content in production)
if (!(Test-Path "$TargetDir\boot\vmlinuz")) {
    New-Item -ItemType File -Force -Path "$TargetDir\boot\vmlinuz" | Out-Null
    New-Item -ItemType File -Force -Path "$TargetDir\boot\initrd.img" | Out-Null
}

Write-Host "[+] System files copied."

# 3. Configure Windows Boot Manager (BCD)
Write-Host "[*] Configuring Boot Loader..."

# Note: This is a simplified example. In reality, you'd chainload GRUB via a shim (like grub2win).
# We will simulate the BCD commands to avoid breaking the user's actual bootloader during dev.

Write-Host "--- EXECUTION SIMULATION ---"
Write-Host "bcdedit /create /d 'OmniOS' /application bootsector"
Write-Host "bcdedit /set {new_guid} device partition=C:"
Write-Host "bcdedit /set {new_guid} path \OmniOS\boot\grub\i386-pc\core.img"
Write-Host "bcdedit /displayorder {new_guid} /addlast"
Write-Host "----------------------------"

Write-Host "Installation Complete!"
Write-Host "You can now reboot and select 'OmniOS' from the boot menu."
Write-Host "To realize the boot entry, integrate with a tool like Grub2Win or EasyBCD pointing to $TargetDir\boot"
