# 🌐 OmniOS - The Web-Based Operating System

![OmniOS Banner](https://via.placeholder.com/800x200?text=OmniOS+Web+Operating+System)

**OmniOS** is a revolutionary operating system where the User Interface (Shell) is built entirely with Web Technologies (Angular, Node.js), running on top of a minimalist Linux kernel.

---

## 🇺🇸 English Documentation

### Overview
OmniOS brings the power of the web to the desktop. It features a modern Glassmorphism UI, a robust Node.js backend for hardware communication, and runs smoothly on both high-end and low-end hardware (2GB RAM).

### Key Features
1.  **Live Mode**: Run the OS entirely from RAM without installing.
2.  **Lite Mode**: Automatically disables heavy visual effects on devices with < 4GB RAM.
3.  **OmniApps**: Built-in suite including OmniWeb (Browser), OmniWord (Docs), and OmniSheet (Spreadsheets).
4.  **Native Installer**: Easy-to-use `.exe` installer for Windows users to set up a dual-boot environment without USB drives.

### Installation
1.  **Direct Install (Windows)**: Run `OmniOS_Setup.exe` as Administrator. Reboot and select "OmniOS".
2.  **Live USB**: Write the `omnios-live.iso` to a USB stick using Rufus or Etcher.

---

## 🇪🇸 Documentación en Español

### Visión General
OmniOS lleva el poder de la web al escritorio. Presenta una interfaz moderna con Glassmorphism, un backend robusto en Node.js para la comunicación con el hardware, y funciona fluidamente tanto en equipos potentes como modestos (2GB RAM).

### Características Principales
1.  **Modo Live**: Ejecute el sistema operativo completamente desde la RAM sin instalar.
2.  **Modo Lite**: Desactiva automáticamente efectos visuales pesados en dispositivos con < 4GB de RAM.
3.  **OmniApps**: Suite integrada que incluye OmniWeb (Navegador), OmniWord (Documentos) y OmniSheet (Hojas de cálculo).
4.  **Instalador Nativo**: Instalador `.exe` fácil de usar para usuarios de Windows para configurar un arranque dual sin memorias USB.

### Instalación
1.  **Instalación Directa (Windows)**: Ejecute `OmniOS_Setup.exe` como Administrador. Reinicie y seleccione "OmniOS".
2.  **Live USB**: Grabe la ISO `omnios-live.iso` en una memoria USB usando Rufus o Etcher.

---

## 🇧🇷 Documentação em Português

### Visão Geral
O OmniOS traz o poder da web para o desktop. Ele possui uma interface moderna com Glassmorphism, um backend robusto em Node.js para comunicação com hardware, e roda suavemente tanto em hardware de ponta quanto em computadores mais modestos (2GB RAM).

### Principais Funcionalidades
1.  **Modo Live**: Rode o sistema operacional inteiramente na memória RAM sem instalar nada.
2.  **Modo Lite** (Leve): Desativa automaticamente efeitos visuais pesados em dispositivos com menos de 4GB de RAM.
3.  **OmniApps**: Pacote de aplicativos nativos incluindo OmniWeb (Navegador), OmniWord (Editor de Texto) e OmniSheet (Planilhas).
4.  **Instalador Nativo**: Instalador `.exe` fácil de usar para usuários Windows configurarem dual-boot sem precisar de pendrive.

### Instalação
1.  **Instalação Direta (Windows)**: Execute o `OmniOS_Setup.exe` como Administrador. Reinicie e selecione "OmniOS".
2.  **Live USB**: Grave a `omnios-live.iso` em um pendrive usando Rufus ou Etcher.

---

## 🛠️ Project Structure / Estrutura do Projeto

-   `apps/frontend`: Angular Application (The Shell/Desktop).
-   `apps/backend`: Node.js Server & API.
-   `apps/system`: C++ Native Addons (N-API).
-   `boot/`: GRUB Configuration.
-   `tools/`: Installers (Windows PowerShell & C# Exe).
