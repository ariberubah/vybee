# Evenjo implementation matrix

Source authority: the unchanged local `.fig`, Prototype page `1:9`, UI page `1:13`, and original ZIP exports. Desktop comparison width: 1440 CSS px. Mobile has no source frames and is an adaptation.

Inventory and per-frame rows are generated from `scripts/build-design.mjs`. All 158 product frames are retained individually, including duplicate names, component states, default/minimized sidebars, and UI-only screens. No frame is considered verified merely because it shares a name or dimensions with an export.

## Work sequence

1. Inventory every product frame, source components, original assets, and transitions.
2. Implement shared React rendering primitives, native controls, routes, local state, and homepage.
3. Compare the homepage before extending shared primitives to remaining screens.
4. Implement all product routes and distinct source states, including UI-only screens.
5. Adapt and test at 375, 390, 768, and 1440 px.
6. Capture comparisons, test purchase/auth/account flows, and document remaining differences.

## Status definitions

- Inventoried: source identity and route recorded.
- Implemented: DOM content and state available at the recorded URL.
- Interaction tested: relevant controls exercised in a browser.
- Compared: screenshot, overlay, and raw pixel difference recorded.
- Verified: no known visible difference remains. A comparison metric alone does not establish this.
- Blocked reference: source attributes exist but no independent Figma render is available; visual verification remains incomplete.

## Frame inventory

158 product frames. Each source ID is directly addressable at its route, including names that repeat.

| Source ID | Page / section | Frame / state | Size | Route | Original reference candidates | Implementation | Visual verification |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `4930:113797` | 1:9 / Sidebar | Personal info form | 1440 × 1026 | `/account/personal-info` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114680` | 1:9 / Sidebar | Ticket list / All | 1440 × 1024 | `/account/tickets` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114760` | 1:9 / Sidebar | Add Payment methods | 1440 × 1066 | `/account/payment-methods` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114784` | 1:9 / Sidebar | Add Payment methods | 1440 × 1066 | `/design/4930-114784` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114809` | 1:9 / Sidebar | Add Payment methods | 1440 × 1066 | `/design/4930-114809` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114834` | 1:9 / Sidebar | Add Payment methods | 1440 × 1066 | `/design/4930-114834` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114859` | 1:9 / Sidebar | Add Payment methods | 1440 × 1066 | `/design/4930-114859` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114884` | 1:9 / Sidebar | Add Payment methods | 1440 × 1066 | `/design/4930-114884` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114909` | 1:9 / Sidebar | Notification list / All | 1440 × 1066 | `/account/notifications` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114924` | 1:9 / Sidebar | Notification list / Read | 1440 × 1066 | `/account/notifications?tab=read` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114933` | 1:9 / Sidebar | Notification list / Unread | 1440 × 1066 | `/account/notifications?tab=unread` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114947` | 1:9 / Sidebar | Account Setting | 1440 × 1066 | `/account/settings` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:114964` | 1:9 / Sidebar | Account Setting | 1440 × 1066 | `/account/settings?state=delete` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:115068` | 1:9 / Sidebar | Purchased ticket | 1440 × 1024 | `/account/tickets/purchased` | Purchased ticket.png | Inventoried | Pending candidate comparison |
| `4930:115274` | 1:9 / Sidebar | Credit card / Empty state | 1440 × 1066 | `/account/payment-methods?state=empty` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:133745` | 1:9 / Sidebar | Add Payment methods | 1440 × 1066 | `/design/4930-133745` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:134389` | 1:9 / Sidebar | Add Payment methods | 1440 × 1066 | `/design/4930-134389` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4930:134917` | 1:9 / Sidebar | Add Payment methods | 1440 × 1066 | `/design/4930-134917` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:177570` | 1:9 / Sidebar | Personal info form | 1440 × 1026 | `/design/5011-177570` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:178860` | 1:9 / Sidebar | Personal info form | 1440 × 1026 | `/design/5011-178860` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:181779` | 1:9 / Sidebar | Personal info form | 1440 × 1026 | `/design/5011-181779` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5220:50185` | 1:9 / Sidebar | Personal info form | 1440 × 1026 | `/design/5220-50185` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5266:34517` | 1:9 / Sidebar | Personal info form | 1440 × 1026 | `/design/5266-34517` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:50745` | 1:9 / Payment | Select card | 1440 × 1132 | `/checkout/select-card` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:50783` | 1:9 / Payment | Ticket-Review | 1440 × 1210 | `/checkout/review` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:50833` | 1:9 / Payment | Successful payment | 1440 × 1024 | `/checkout/success` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:51277` | 1:9 / Payment | Card information | 1440 × 1602 | `/checkout/card` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:51336` | 1:9 / Payment | Ticket-quantity | 1440 × 1024 | `/checkout/quantity` | Ticket-quantity.png | Inventoried | Pending candidate comparison |
| `6047:51373` | 1:9 / Payment | Locked price | 1440 × 1024 | `/checkout/locked-price` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:51803` | 1:9 / Payment | Select card | 1440 × 1132 | `/checkout/select-card?state=selected` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:51972` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-51972` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:52131` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-52131` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:52290` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-52290` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:52449` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-52449` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:52608` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-52608` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:52767` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-52767` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:52926` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-52926` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:53085` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-53085` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:53244` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-53244` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6047:54010` | 1:9 / Payment | Card information | 1440 × 1602 | `/design/6047-54010` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5976:57965` | 1:9 / Login | Login-email | 1440 × 1024 | `/login` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5976:58128` | 1:9 / Login | Sign up-email | 1440 × 1024 | `/signup` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5986:63572` | 1:9 / Login | Sign up-phone number | 1440 × 1024 | `/signup/phone` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5986:65016` | 1:9 / Login | Sign up-phone number | 1440 × 1024 | `/design/5986-65016` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5986:67889` | 1:9 / Login | Sign up-phone number | 1440 × 1024 | `/design/5986-67889` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5986:69336` | 1:9 / Login | Sign up-phone number | 1440 × 1024 | `/design/5986-69336` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5999:70113` | 1:9 / Login | Sign up-phone number | 1440 × 1024 | `/design/5999-70113` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5999:70868` | 1:9 / Login | Sign up-phone number | 1440 × 1024 | `/design/5999-70868` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5999:71621` | 1:9 / Login | Sign up-phone number | 1440 × 1024 | `/design/5999-71621` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5999:72473` | 1:9 / Login | Sign up-phone number inactive | 1440 × 1024 | `/signup/verify/phone?state=inactive` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5999:72570` | 1:9 / Login | Sign up-phone number active | 1440 × 1024 | `/signup/verify/phone?state=active` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6097:50922` | 1:9 / Home | Home | 1440 × 6425 | `/` | Home.jpg, Home-1.jpg | Inventoried | Pending candidate comparison |
| `4637:110971` | 1:9 / Enent list | Event list-3 | 1440 × 3425 | `/design/4637-110971` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4880:37005` | 1:9 / Enent list | Event list-4 | 1440 × 3425 | `/design/4880-37005` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4880:37898` | 1:9 / Enent list | Event list-5 | 1440 × 3425 | `/design/4880-37898` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6097:51224` | 1:9 / Enent list | Event list | 1440 × 4373 | `/events` | Event list.png | Inventoried | Pending candidate comparison |
| `6097:51341` | 1:9 / Enent list | Event list2 | 1440 × 4373 | `/events?state=alternate` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6100:52916` | 1:9 / Buy ticket | Tickets | 1440 × 3572 | `/events/adele` | Tickets.jpg | Inventoried | Pending candidate comparison |
| `6100:52981` | 1:9 / Buy ticket | buy ticket choose section-concert1 | 1440 × 1901 | `/booking/adele/sections` | buy ticket choose section-concert1.jpg, buy ticket choose section-concert1-1.jpg, buy ticket choose section-concert1-2.jpg | Inventoried | Pending candidate comparison |
| `6100:53024` | 1:9 / Buy ticket | buy ticket choose section-concert1 | 1440 × 1901 | `/booking/adele/sections?state=selected` | buy ticket choose section-concert1.jpg, buy ticket choose section-concert1-1.jpg, buy ticket choose section-concert1-2.jpg | Inventoried | Pending candidate comparison |
| `6100:53068` | 1:9 / Buy ticket | buy ticket choose section-concert1 | 1440 × 1901 | `/booking/adele/sections?state=tooltip` | buy ticket choose section-concert1.jpg, buy ticket choose section-concert1-1.jpg, buy ticket choose section-concert1-2.jpg | Inventoried | Pending candidate comparison |
| `6100:53110` | 1:9 / Buy ticket | buy ticket choose seat-concert 6 | 1440 × 2032 | `/booking/adele/seats` | buy ticket choose seat-concert 6.jpg | Inventoried | Pending candidate comparison |
| `6100:53136` | 1:9 / Buy ticket | buy ticket choose seat-concert 7 | 1440 × 2032 | `/booking/adele/seats?state=selected` | buy ticket choose seat-concert 7.jpg | Inventoried | Pending candidate comparison |
| `6100:53180` | 1:9 / Buy ticket | buy ticket choose seat-concert 9 | 1440 × 2032 | `/booking/adele/seats?state=multiple` | buy ticket choose seat-concert 9.jpg | Inventoried | Pending candidate comparison |
| `6100:53466` | 1:9 / Buy ticket | popup | 1440 × 1024 | `/booking/adele/sections?state=quantity-dialog` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6100:53486` | 1:9 / Buy ticket | buy ticket choose seat-concert 8 | 1440 × 2070 | `/booking/adele/seats?state=zone` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6100:57046` | 1:9 / Buy ticket | popup | 1440 × 1024 | `/booking/adele/seats?state=quantity-dialog` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4630:68790` | 1:9 / Flow 2 | buy ticket choose section | 1440 × 2021 | `/booking/chelsea-liverpool/sections` | buy ticket choose section.jpg | Inventoried | Pending candidate comparison |
| `4630:68921` | 1:9 / Flow 2 | Buy ticket choose section1 | 1440 × 2070 | `/booking/chelsea-liverpool/sections?state=selected` | Buy ticket choose section1.jpg, Buy ticket choose section1-1.jpg | Inventoried | Pending candidate comparison |
| `4630:68970` | 1:9 / Flow 2 | Buy ticket choose section2 | 1440 × 2070 | `/booking/chelsea-liverpool/sections?state=ready` | Buy ticket choose section2.jpg | Inventoried | Pending candidate comparison |
| `5091:93505` | 1:9 / Flow 2 | buy ticket choose section | 1440 × 1023 | `/booking/chelsea-liverpool/sections?state=quantity-dialog` | buy ticket choose section-1.jpg, buy ticket choose section-2.jpg | Inventoried | Pending candidate comparison |
| `5259:41072` | 1:9 / Flow 2 | Event list | 1440 × 4373 | `/design/5259-41072` | Event list.png | Inventoried | Pending candidate comparison |
| `5259:41191` | 1:9 / Flow 2 | Event list-1 | 1440 × 4373 | `/design/5259-41191` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5259:41316` | 1:9 / Flow 2 | Event list-2 | 1440 × 3425 | `/design/5259-41316` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5259:41427` | 1:9 / Flow 2 | Event list-2 | 1440 × 3425 | `/design/5259-41427` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5259:41536` | 1:9 / Flow 2 | Event list-2 | 1440 × 3425 | `/design/5259-41536` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5297:30106` | 1:9 / Flow 2 | Tickets | 1440 × 3247 | `/events/chelsea-liverpool` | Tickets-1.jpg | Inventoried | Pending candidate comparison |
| `5297:40024` | 1:9 / Flow 2 | Buy ticket choose section1 | 1440 × 2070 | `/booking/chelsea-liverpool/sections?state=tooltip` | Buy ticket choose section1.jpg, Buy ticket choose section1-1.jpg | Inventoried | Pending candidate comparison |
| `6100:57079` | 1:9 / Flow 2 | Home | 1440 × 6425 | `/?signedIn=1` | Home.jpg, Home-1.jpg | Inventoried | Pending candidate comparison |
| `6101:59806` | 1:9 / Flow 2 | buy ticket choose section | 1440 × 1023 | `/booking/chelsea-liverpool/sections?state=quantity-dialog-alt` | buy ticket choose section-1.jpg, buy ticket choose section-2.jpg | Inventoried | Pending candidate comparison |
| `5813:54815` | 1:13 / Home page | Home | 1440 × 6425 | `/?frame=5813-54815` | Home.jpg, Home-1.jpg | Inventoried | Pending candidate comparison |
| `5691:54072` | 1:13 / Event List | Event list | 1440 × 4373 | `/design/5691-54072` | Event list.png | Inventoried | Pending candidate comparison |
| `5692:56103` | 1:13 / Event List | Event list2 | 1440 × 4373 | `/design/5692-56103` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4274:84700` | 1:13 / About & Terms | Terms | 1440 × 1685 | `/terms` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5892:21671` | 1:13 / About & Terms | About us | 1440 × 4295 | `/about` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `8067:22606` | 1:13 / About & Terms | 404 Error | 1440 × 833 | `/404` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:98613` | 1:13 / Login/SignUp | Login-phone number | 1440 × 1024 | `/login/phone` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:98709` | 1:13 / Login/SignUp | Forgot password-phone number | 1440 × 1024 | `/forgot-password/phone` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:98799` | 1:13 / Login/SignUp | Forgot password-phone number inactive | 1440 × 1024 | `/verify/phone?state=inactive` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:98896` | 1:13 / Login/SignUp | Forgot password-phone number active | 1440 × 1024 | `/verify/phone?state=active` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:98992` | 1:13 / Login/SignUp | Forgot Password - reset password | 1440 × 1024 | `/reset-password` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99100` | 1:13 / Login/SignUp | Login-email | 1440 × 1024 | `/design/4025-99100` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99200` | 1:13 / Login/SignUp | Forgot password-email  | 1440 × 1024 | `/forgot-password/email` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99288` | 1:13 / Login/SignUp | Forgot password-email inactive | 1440 × 1024 | `/verify/email?state=inactive` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99384` | 1:13 / Login/SignUp | Forgot password-email active | 1440 × 1024 | `/verify/email?state=active` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99480` | 1:13 / Login/SignUp | Sign up-email | 1440 × 1024 | `/design/4025-99480` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99580` | 1:13 / Login/SignUp | Sign up-email inactive | 1440 × 1024 | `/signup/verify/email?state=inactive` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99677` | 1:13 / Login/SignUp | Sign up-email active | 1440 × 1024 | `/signup/verify/email?state=active` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99773` | 1:13 / Login/SignUp | Sign up-phone number | 1440 × 1024 | `/design/4025-99773` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99869` | 1:13 / Login/SignUp | Sign up-phone number inactive | 1440 × 1024 | `/design/4025-99869` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4025:99966` | 1:13 / Login/SignUp | Sign up-phone number active | 1440 × 1024 | `/design/4025-99966` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5802:68834` | 1:13 / Login/SignUp | Forgot password-reset pasword Done | 1440 × 1024 | `/reset-password/done` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5802:68835` | 1:13 / Login/SignUp | Forgot password-reset pasword Done | 1440 × 1024 | `/reset-password/done?state=alternate` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4034:43107` | 1:13 / Payment | Ticket-Review | 1440 × 1210 | `/design/4034-43107` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4034:43157` | 1:13 / Payment | Successful payment | 1440 × 1024 | `/design/4034-43157` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4034:43601` | 1:13 / Payment | Card information | 1440 × 1602 | `/design/4034-43601` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4034:43660` | 1:13 / Payment | Ticket-quantity | 1440 × 1024 | `/design/4034-43660` | Ticket-quantity.png | Inventoried | Pending candidate comparison |
| `4408:83556` | 1:13 / Payment | Locked price | 1440 × 1024 | `/design/4408-83556` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `4417:291838` | 1:13 / Payment | Select card | 1440 × 1132 | `/design/4417-291838` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5692:58795` | 1:13 / BUY TICKET | Tickets | 1440 × 3572 | `/design/5692-58795` | Tickets.jpg | Inventoried | Pending candidate comparison |
| `5692:59451` | 1:13 / BUY TICKET | popup | 1440 × 1024 | `/design/5692-59451` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5692:59604` | 1:13 / BUY TICKET | buy ticket choose section-concert1 | 1440 × 1901 | `/design/5692-59604` | buy ticket choose section-concert1.jpg, buy ticket choose section-concert1-1.jpg, buy ticket choose section-concert1-2.jpg | Inventoried | Pending candidate comparison |
| `5692:59650` | 1:13 / BUY TICKET | buy ticket choose section-concert1 | 1440 × 1901 | `/design/5692-59650` | buy ticket choose section-concert1.jpg, buy ticket choose section-concert1-1.jpg, buy ticket choose section-concert1-2.jpg | Inventoried | Pending candidate comparison |
| `5692:59696` | 1:13 / BUY TICKET | buy ticket choose section-concert1 | 1440 × 1901 | `/design/5692-59696` | buy ticket choose section-concert1.jpg, buy ticket choose section-concert1-1.jpg, buy ticket choose section-concert1-2.jpg | Inventoried | Pending candidate comparison |
| `5692:59872` | 1:13 / BUY TICKET | buy ticket choose seat-concert 6 | 1440 × 2032 | `/design/5692-59872` | buy ticket choose seat-concert 6.jpg | Inventoried | Pending candidate comparison |
| `5692:59927` | 1:13 / BUY TICKET | buy ticket choose seat-concert 7 | 1440 × 2032 | `/design/5692-59927` | buy ticket choose seat-concert 7.jpg | Inventoried | Pending candidate comparison |
| `5692:60020` | 1:13 / BUY TICKET | buy ticket choose seat-concert 8 | 1440 × 2070 | `/design/5692-60020` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5692:60064` | 1:13 / BUY TICKET | buy ticket choose seat-concert 9 | 1440 × 2032 | `/design/5692-60064` | buy ticket choose seat-concert 9.jpg | Inventoried | Pending candidate comparison |
| `5697:50445` | 1:13 / BUY TICKET | buy ticket choose section | 1440 × 2057 | `/design/5697-50445` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5697:50496` | 1:13 / BUY TICKET | Buy ticket choose section1 | 1440 × 2057 | `/design/5697-50496` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5697:50548` | 1:13 / BUY TICKET | Buy ticket choose section1 | 1440 × 2057 | `/design/5697-50548` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5697:50597` | 1:13 / BUY TICKET | Buy ticket choose section2 | 1440 × 2057 | `/design/5697-50597` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:120439` | 1:13 / Sidebar/ default | Personal info form | 1440 × 1026 | `/design/5011-120439` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:120604` | 1:13 / Sidebar/ default | Personal info form | 1440 × 1026 | `/design/5011-120604` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:120769` | 1:13 / Sidebar/ default | Personal info form | 1440 × 1026 | `/design/5011-120769` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:120935` | 1:13 / Sidebar/ default | Personal info form | 1440 × 1026 | `/design/5011-120935` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121168` | 1:13 / Sidebar/ default | Ticket list / Pending | 1440 × 1024 | `/account/tickets?tab=pending` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121182` | 1:13 / Sidebar/ default | Ticket list / All | 1440 × 1024 | `/design/5011-121182` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121208` | 1:13 / Sidebar/ default | Ticket list | 1440 × 1024 | `/account/tickets?tab=active` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121235` | 1:13 / Sidebar/ default | Ticket list / Canceled | 1440 × 1024 | `/account/tickets?tab=canceled` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121247` | 1:13 / Sidebar/ default | Ticket list / Completed | 1440 × 1024 | `/account/tickets?tab=completed` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121408` | 1:13 / Sidebar/ default | Notification list / All | 1440 × 1066 | `/design/5011-121408` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121423` | 1:13 / Sidebar/ default | Notification list / Read | 1440 × 1066 | `/design/5011-121423` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121432` | 1:13 / Sidebar/ default | Notification list / Unread | 1440 × 1066 | `/design/5011-121432` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121446` | 1:13 / Sidebar/ default | Account Setting | 1440 × 1066 | `/design/5011-121446` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121567` | 1:13 / Sidebar/ default | Purchased ticket | 1440 × 1024 | `/design/5011-121567` | Purchased ticket.png | Inventoried | Pending candidate comparison |
| `5011:121659` | 1:13 / Sidebar/ default | Ticket / Empty state | 1440 × 1024 | `/account/tickets?state=empty` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121716` | 1:13 / Sidebar/ default | Notification / Empty state | 1440 × 1024 | `/account/notifications?state=empty` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121773` | 1:13 / Sidebar/ default | Credit card / Empty state | 1440 × 1066 | `/design/5011-121773` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `5011:121834` | 1:13 / Sidebar/ default | Add Payment methods | 1440 × 1066 | `/design/5011-121834` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:73578` | 1:13 / Sidebar/minimize | Personal info form | 1440 × 1026 | `/design/6139-73578` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:73740` | 1:13 / Sidebar/minimize | Personal info form | 1440 × 1026 | `/design/6139-73740` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:73902` | 1:13 / Sidebar/minimize | Personal info form | 1440 × 1026 | `/design/6139-73902` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74065` | 1:13 / Sidebar/minimize | Personal info form | 1440 × 1026 | `/design/6139-74065` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74298` | 1:13 / Sidebar/minimize | Ticket list / Pending | 1440 × 1024 | `/design/6139-74298` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74314` | 1:13 / Sidebar/minimize | Ticket list / All | 1440 × 1024 | `/design/6139-74314` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74341` | 1:13 / Sidebar/minimize | Ticket list | 1440 × 1024 | `/design/6139-74341` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74368` | 1:13 / Sidebar/minimize | Ticket list / Canceled | 1440 × 1024 | `/design/6139-74368` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74382` | 1:13 / Sidebar/minimize | Ticket list / Completed | 1440 × 1024 | `/design/6139-74382` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74397` | 1:13 / Sidebar/minimize | Notification list / All | 1440 × 1066 | `/design/6139-74397` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74414` | 1:13 / Sidebar/minimize | Notification list / Read | 1440 × 1066 | `/design/6139-74414` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74425` | 1:13 / Sidebar/minimize | Notification list / Unread | 1440 × 1066 | `/design/6139-74425` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74441` | 1:13 / Sidebar/minimize | Account Setting | 1440 × 1066 | `/design/6139-74441` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74459` | 1:13 / Sidebar/minimize | Purchased ticket | 1440 × 1024 | `/design/6139-74459` | Purchased ticket.png | Inventoried | Pending candidate comparison |
| `6139:74551` | 1:13 / Sidebar/minimize | Ticket / Empty state | 1440 × 1024 | `/design/6139-74551` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74611` | 1:13 / Sidebar/minimize | Notification / Empty state | 1440 × 1024 | `/design/6139-74611` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74624` | 1:13 / Sidebar/minimize | Credit card / Empty state | 1440 × 1066 | `/design/6139-74624` | No independent export | Inventoried | Blocked reference: original render unavailable |
| `6139:74637` | 1:13 / Sidebar/minimize | Add Payment methods | 1440 × 1066 | `/design/6139-74637` | No independent export | Inventoried | Blocked reference: original render unavailable |
