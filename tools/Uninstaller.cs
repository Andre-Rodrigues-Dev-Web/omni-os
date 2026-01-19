using System;
using System.Diagnostics;
using System.IO;
using System.Security.Principal;

namespace OmniOS_Uninstaller
{
    class Program
    {
        static string TargetDir = @"C:\OmniOS";
        static string UninstallIdFile = @"C:\OmniOS\uninstall.id";

        static void Main(string[] args)
        {
            Console.Title = "OmniOS Uninstaller";
            Console.ForegroundColor = ConsoleColor.Yellow;
            Console.WriteLine("==========================================");
            Console.WriteLine("          OmniOS - Uninstaller           ");
            Console.WriteLine("==========================================");
            Console.ResetColor();

            if (!IsAdministrator())
            {
                Console.WriteLine("Please run as Administrator.");
                Console.ReadKey();
                return;
            }

            Console.WriteLine("This will remove OmniOS and its boot entry.");
            Console.Write("Are you sure? (Y/N): ");
            string confirm = Console.ReadLine();
            if (confirm.ToUpper() != "Y") return;

            try
            {
                // 1. Remove Boot Entry
                if (File.Exists(UninstallIdFile))
                {
                    string guid = File.ReadAllText(UninstallIdFile).Trim();
                    Console.WriteLine("Removing Boot Entry: " + guid);
                    RunProcess("bcdedit", "/delete " + guid);
                }
                else
                {
                    Console.WriteLine("WARNING: Uninstall ID not found. You may need to remove the boot entry manually using msconfig.");
                }

                // 2. Remove Files
                Console.WriteLine("Removing Files...");
                if (Directory.Exists(TargetDir))
                {
                    Directory.Delete(TargetDir, true);
                }

                Console.ForegroundColor = ConsoleColor.Green;
                Console.WriteLine("Uninstallation Complete.");
            }
            catch (Exception ex)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("Error: " + ex.Message);
            }
            
            Console.ResetColor();
            Console.WriteLine("Press any key to exit...");
            Console.ReadKey();
        }

        static void RunProcess(string filename, string arguments)
        {
            ProcessStartInfo psi = new ProcessStartInfo(filename, arguments);
            psi.CreateNoWindow = true;
            psi.UseShellExecute = false;
            Process.Start(psi).WaitForExit();
        }

        public static bool IsAdministrator()
        {
            var identity = WindowsIdentity.GetCurrent();
            var principal = new WindowsPrincipal(identity);
            return principal.IsInRole(WindowsBuiltInRole.Administrator);
        }
    }
}
