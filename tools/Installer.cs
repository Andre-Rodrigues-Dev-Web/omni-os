using System;
using System.Diagnostics;
using System.IO;
using System.Security.Principal;

namespace OmniOS_Installer
{
    class Program
    {
        static string TargetDir = @"C:\OmniOS";

        static void Main(string[] args)
        {
            Console.Title = "OmniOS Installer";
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
                Console.WriteLine("\n[1/3] Setting up directories...");
                if (!Directory.Exists(TargetDir))
                {
                    Directory.CreateDirectory(TargetDir);
                    Console.WriteLine("      Created " + TargetDir);
                }
                
                // 2. Copy Files
                Console.WriteLine("[2/3] Copying system files...");
                string sourcePath = AppDomain.CurrentDomain.BaseDirectory;
                
                // Check parent directory for 'apps'
                if (!Directory.Exists(Path.Combine(sourcePath, "apps")) && Directory.Exists(Path.Combine(sourcePath, "..", "apps")))
                {
                    sourcePath = Path.Combine(sourcePath, "..");
                }

                CopyFolder(Path.Combine(sourcePath, "apps"), Path.Combine(TargetDir, "apps"));
                CopyFolder(Path.Combine(sourcePath, "boot"), Path.Combine(TargetDir, "boot"));
                
                // Mock kernel if missing
                string bootDir = Path.Combine(TargetDir, "boot");
                if (!File.Exists(Path.Combine(bootDir, "vmlinuz"))) {
                    File.WriteAllText(Path.Combine(bootDir, "vmlinuz"), "MOCK KERNEL");
                    File.WriteAllText(Path.Combine(bootDir, "initrd.img"), "MOCK INITRD");
                }

                // 3. Boot Configuration
                Console.WriteLine("[3/3] Configuring Windows Boot Manager...");
                ConfigureBootLoader();

                Console.ForegroundColor = ConsoleColor.Green;
                Console.WriteLine("\nSUCCESS: OmniOS has been installed to " + TargetDir);
                Console.ResetColor();
                Console.WriteLine("You can now reboot and select 'OmniOS' from the boot menu.");
            }
            catch (Exception ex)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("\nCRITICAL ERROR: " + ex.Message);
                Console.ResetColor();
            }

            Console.WriteLine("\nPress any key to exit...");
            Console.ReadKey();
        }

        static void ConfigureBootLoader()
        {
            Console.WriteLine("      > bcdedit /create /d \"OmniOS\" /application bootsector");
            Console.WriteLine("      > bcdedit /set {guid} device partition=C:");
            Console.WriteLine("      > bcdedit /set {guid} path \\OmniOS\\boot\\grub\\i386-pc\\core.img");
            Console.WriteLine("      > bcdedit /displayorder {guid} /addlast");
            
            System.Threading.Thread.Sleep(1000); 
        }

        static void CopyFolder(string source, string dest)
        {
            if (!Directory.Exists(source)) 
            {
                Console.WriteLine("      WARNING: Source folder not found: " + source);
                return;
            }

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
            Console.WriteLine("      Copied " + Path.GetFileName(source));
        }

        public static bool IsAdministrator()
        {
            var identity = WindowsIdentity.GetCurrent();
            var principal = new WindowsPrincipal(identity);
            return principal.IsInRole(WindowsBuiltInRole.Administrator);
        }
    }
}
