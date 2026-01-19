using System;
using System.Diagnostics;
using System.IO;
using System.Security.Principal;
using System.Text.RegularExpressions;

namespace OmniOS_Installer
{
    class Program
    {
        static string TargetDir = @"C:\OmniOS";
        static string BcdBackupFile = @"C:\OmniOS\bcd_backup";
        static string InstallLog = @"C:\OmniOS\install.log";
        static string UninstallIdFile = @"C:\OmniOS\uninstall.id";

        static void Main(string[] args)
        {
            Console.Title = "OmniOS Installer (Production)";
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("==========================================");
            Console.WriteLine("       OmniOS - Direct HDD Installer      ");
            Console.WriteLine("==========================================");
            Console.ResetColor();

            if (!IsAdministrator())
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("ERROR: This installer requires Administrator privileges.");
                Console.ResetColor();
                Console.WriteLine("Please right-click and 'Run as Administrator'.");
                Console.ReadKey();
                return;
            }

            try
            {
                // 1. Setup Directories
                Console.WriteLine("\n[1/4] Setting up directories...");
                if (!Directory.Exists(TargetDir))
                {
                    Directory.CreateDirectory(TargetDir);
                }
                
                // 2. Backup BCD
                Console.WriteLine("[2/4] Backing up Windows Boot Configuration...");
                RunProcess("bcdedit", "/export \"" + BcdBackupFile + "\"");
                Console.WriteLine("      Backup saved to " + BcdBackupFile);

                // 3. Copy Files
                Console.WriteLine("[3/4] Copying system files...");
                string sourcePath = AppDomain.CurrentDomain.BaseDirectory;
                if (!Directory.Exists(Path.Combine(sourcePath, "apps")) && Directory.Exists(Path.Combine(sourcePath, "..", "apps")))
                {
                    sourcePath = Path.Combine(sourcePath, "..");
                }
                CopyFolder(Path.Combine(sourcePath, "apps"), Path.Combine(TargetDir, "apps"));
                CopyFolder(Path.Combine(sourcePath, "boot"), Path.Combine(TargetDir, "boot"));
                
                // Mock kernel check (warn user)
                string bootDir = Path.Combine(TargetDir, "boot");
                if (!File.Exists(Path.Combine(bootDir, "vmlinuz")) || new FileInfo(Path.Combine(bootDir, "vmlinuz")).Length < 1000) {
                     Console.ForegroundColor = ConsoleColor.Yellow;
                     Console.WriteLine("      WARNING: Real Kernel not found. Installing Mock files.");
                     Console.ResetColor();
                     File.WriteAllText(Path.Combine(bootDir, "vmlinuz"), "MOCK KERNEL");
                     File.WriteAllText(Path.Combine(bootDir, "initrd.img"), "MOCK INITRD");
                }

                // 4. Boot Configuration (Real)
                Console.WriteLine("[4/4] Configuring Windows Boot Manager...");
                string guid = CreateBootEntry();
                
                if (!string.IsNullOrEmpty(guid))
                {
                    File.WriteAllText(UninstallIdFile, guid);
                    Console.ForegroundColor = ConsoleColor.Green;
                    Console.WriteLine("\nSUCCESS: OmniOS installed successfully!");
                    Console.WriteLine("GUID: " + guid);
                }
                else
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine("\nFAILED to create boot entry.");
                }

            }
            catch (Exception ex)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("\nCRITICAL ERROR: " + ex.Message);
            }

            Console.ResetColor();
            Console.WriteLine("\nPress any key to exit...");
            Console.ReadKey();
        }

        static string CreateBootEntry()
        {
            // 1. Create Entry
            string output = RunProcess("bcdedit", "/create /d \"OmniOS\" /application bootsector");
            // Output format: The entry {GUID} was successfully created.
            
            // Regex to extract GUID: {[a-fA-F0-9-]+}
            Match match = Regex.Match(output, @"\{([a-fA-F0-9\-]+)\}");
            if (!match.Success) return null;

            string guid = match.Value; // Includes braces

            // 2. Configure Entry
            RunProcess("bcdedit", "/set " + guid + " device partition=C:");
            RunProcess("bcdedit", "/set " + guid + " path \\OmniOS\\boot\\grub\\i386-pc\\core.img");
            RunProcess("bcdedit", "/displayorder " + guid + " /addlast");

            return guid;
        }

        static string RunProcess(string filename, string arguments)
        {
            ProcessStartInfo psi = new ProcessStartInfo(filename, arguments);
            psi.RedirectStandardOutput = true;
            psi.UseShellExecute = false;
            psi.CreateNoWindow = true;
            
            using (Process p = Process.Start(psi))
            {
                string output = p.StandardOutput.ReadToEnd();
                p.WaitForExit();
                return output;
            }
        }

        static void CopyFolder(string source, string dest)
        {
            if (!Directory.Exists(source)) return;
            if (!Directory.Exists(dest)) Directory.CreateDirectory(dest);

            foreach (string file in Directory.GetFiles(source))
            {
                string destFile = Path.Combine(dest, Path.GetFileName(file));
                File.Copy(file, destFile, true);
            }

            foreach (string folder in Directory.GetDirectories(source))
            {
                string destFolder = Path.Combine(dest, Path.GetFileName(folder));
                CopyFolder(folder, destFolder);
            }
        }

        public static bool IsAdministrator()
        {
            var identity = WindowsIdentity.GetCurrent();
            var principal = new WindowsPrincipal(identity);
            return principal.IsInRole(WindowsBuiltInRole.Administrator);
        }
    }
}
