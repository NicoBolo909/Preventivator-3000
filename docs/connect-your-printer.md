# Connect your Bambu Lab printer

[Italiano](collegare-la-stampante.md) | **English** · [Back to the overview](../README.en.md)

With the printer connected, the dashboard shows the current print: layer, percentage, time left and temperatures. The app **only reads**: it cannot start, stop or change prints.

![The current print in the dashboard](screenshots/en/dashboard.png)

*The screenshots use sample data.*

## What you need

- **Preventivator 3000 V1.8 or later**, for Windows or Mac, installed with the file from the [latest release](../../../releases/latest). The automatic update alone is not enough.
- A Bambu Lab printer, switched on. The connection is tested with the **A1** from Windows. From a Mac it has only been tested with a simulated printer; other models have not been verified.
- Computer and printer on the **same** home network.

## 1. Read the details on the printer

On the A1 screen, open **Settings**. Names may vary slightly with the firmware.

| Detail | Where to find it | What it looks like |
|---|---|---|
| **Access code** | **LAN Only** page | 8 characters |
| **IP address** | **LAN Only** page | for example `192.168.1.50` |
| **Serial number** | **Device** page | a long string of letters and numbers |

- **You do not need to keep LAN Only mode on**: it disconnects the printer from the cloud and from the Bambu Handy app. You only need to read the details. If the code is not shown, turn the mode on for a moment, copy the code and turn it off again.
- **The MAC address is not needed**: it is the one with colons, such as `A1:B2:C3:D4:E5:F6`.

## 2. Enter them in the app

1. Open **Settings → Printer**.
2. Press **Search** and wait a few seconds. If Windows asks for permission, allow access on private networks; if the Mac asks, allow access to the local network. If the printer is found, the IP address and serial number are filled in for you; otherwise type them in.
3. Enter the **access code**, respecting upper and lower case.
4. Press **Save and connect**.

![Printer details in Settings](screenshots/en/printer-connect.png)

## 3. Check the connection

The status appears below the code, for example **Ready** or **Printing**, with the temperatures.

![Printer connected](screenshots/en/printer-connected.png)

From now on the app connects by itself at every start.

## The 3D model in the dashboard

While printing, the model grows together with the real part. The app looks it up by name, first in your quotes and then among the STL and 3MF files in Desktop, Downloads and Documents. If it cannot find it, press **Choose the 3D model**: it is remembered for next time.

## If it does not connect

| Message | What to do |
|---|---|
| **Printer not reachable** | Check that it is on and on the same network. The IP address can change, for example after restarting the router: press **Search** again or read it on the printer. |
| **Access code not valid** | Read it again on the printer and re-enter it. |
| **The printer with this serial number does not answer** | Check the serial number and IP address. |
| **The printer identifies itself differently than usual** | If you updated or replaced it, enter the code again and save. |
| **No printer found** | The search may be blocked by the firewall or router. Enter the details by hand. |

On a Mac, also check **System Settings → Privacy & Security → Local Network**: Preventivator 3000 must be turned on.

A guest Wi-Fi network or a VPN can also prevent the connection.

## Security

- The access code is like a password: **do not share it**, and cover it in photos of the screen.
- It stays encrypted on your computer and is not included in backups.
- **Disconnect** deletes it from the computer.

---

Bambu Lab and Bambu Handy are trademarks of their respective owners. Preventivator 3000 is an independent project.
