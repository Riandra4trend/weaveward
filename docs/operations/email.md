# Email

Mailboxes for `weaveward.com` run on Zoho Mail. The website itself sends contact form notifications through Resend from the subdomain `send.weaveward.com`, so the two never share DNS records. Cloudflare Email Routing stays off on the apex, because it replaces the apex MX records and cannot work alongside an external mail server ([cloudflare.md](cloudflare.md)).

## The addresses

| Address | Kind in Zoho | Reaches | Used for |
|---|---|---|---|
| `riandradiva@weaveward.com` | User mailbox, super administrator | Riandra | Owns the Zoho organization; created during sign-up |
| `aliffirdaus@weaveward.com` | User mailbox | Alif | Personal mailbox |
| `sales@weaveward.com` | Group | Both | Project enquiries; the website's lead notifications (`LEAD_NOTIFICATION_EMAIL`) |
| `business@weaveward.com` | Group | Both | General company mail; also receives the DMARC reports |
| `partnership@weaveward.com` | Group | Both | Technology, agency and referral partners |
| `support@weaveward.com` | Group | Both | Client support; also the contact in `/.well-known/security.txt` |

Why this split:

- The Forever Free plan allows five users. Two personal mailboxes use two and leave three for future staff
- The role addresses are groups (distribution lists) rather than users. A group is not a user account, so it does not use a licence, both founders receive every message, and nothing breaks when someone leaves. Members can reply as the group once the group allows it
- If the account has no Groups section, or Zoho asks for an upgrade to create one, use aliases instead. Zoho offers aliases to free and paid users on their own domain (Users > the user > Mailbox Settings > Email Alias). An alias belongs to exactly one user and the free plan cannot forward mail, so split them by who handles each area, for example `sales@` and `partnership@` on `riandradiva@`, and `support@` and `business@` on `aliffirdaus@`
- Use local parts in lowercase exactly as listed; the website, `security.txt` and the structured data already publish these addresses

## What the Forever Free plan gives you

- Up to 5 users with 5 GB each, and one domain
- The web app and the Zoho Mail mobile apps only: no IMAP, POP or ActiveSync, so Outlook, Apple Mail or the Gmail app cannot connect
- Aliases on your own domain; no forwarding to other providers (paid plans only)
- Availability depends on the data center Zoho assigns; if the free plan is not offered after sign-up, choose Mail Lite

Mail Lite is priced per user, and in some regions it is billed yearly only (see zoho.com/mail/zohomail-pricing.html). Upgrade only when you need desktop or phone mail apps over IMAP or ActiveSync, forwarding, SMTP for an application, or external members in groups. The setup below does not change.

## Set up Zoho Mail

### 1. Sign up

Go to zoho.com/mail, open Pricing and start the Forever Free plan. Use `riandradiva18@gmail.com` as the contact address (or Sign in with Google) and a mobile number for the verification code. Choose Indonesia as the country: Zoho picks the data center from it. After sign-in, the domain in the browser's address bar shows the data center (for example `mail.zoho.com`, `mail.zoho.in` or `mail.zoho.eu`); you need it in step 7.

### 2. Add the domain

Choose to add a domain you already own, enter `weaveward.com` and the organization name Weaveward.

### 3. Verify that you own the domain

Pick the TXT method and copy the value, which looks like `zoho-verification=zb12345678.zmverify.zoho.com`. Add it with the zone script (in the window with the API token from [deployment.md](deployment.md), step 6), first as a plan and then for real:

```powershell
npm run cloudflare:zone -- --zoho-verify "zoho-verification=zb12345678.zmverify.zoho.com"
npm run cloudflare:zone -- --zoho-verify "zoho-verification=zb12345678.zmverify.zoho.com" --apply
```

Or add it by hand in Cloudflare: DNS > Records > Add record, type TXT, name `@`, the value as content, TTL Auto. Then choose Verify TXT record in Zoho. Cloudflare publishes changes within minutes; retry after a few minutes if Zoho does not see it yet.

### 4. Create the super administrator mailbox

When Zoho asks for the first user, enter `riandradiva`. This becomes `riandradiva@weaveward.com`, the super administrator.

### 5. Add the second user

In the Admin Console (`mailadmin.zoho.com`, or the same host for your data center), open Users > Add and create `aliffirdaus` with a first and last name and a temporary password of at least 8 characters with an upper-case letter, a lower-case letter, a digit and a special character. Tick the option to change the password at first sign-in, and give the password to Alif in person or over a messenger, not by email.

### 6. Create the four role addresses

In the Admin Console open Groups > Distribution List > Create, once for each of `sales`, `business`, `partnership` and `support`:

1. Name the group and set its email address (for example `sales@weaveward.com`)
2. Under who can send emails to your group, choose Everyone, because customers and partners write from outside
3. Add `riandradiva@` as Moderator and `aliffirdaus@` as Member (every group needs at least one moderator)
4. In the group's Advanced settings, under Email Delivery and Permissions, allow members to send email using the group address as the From address, so replies come from `sales@` and the others

### 7. Point the domain's mail at Zoho

Find the values for your data center in the Admin Console under Domains > `weaveward.com` > Email Configuration (the setup wizard shows the same list). Run the zone script with the matching region, compare its plan with Zoho's values, then apply:

```powershell
npm run cloudflare:zone -- --zoho-region us
npm run cloudflare:zone -- --zoho-region us --apply
```

| Data center domain | `--zoho-region` | MX hosts (priorities 10, 20, 50) | SPF include |
|---|---|---|---|
| `zoho.com` | `us` | `mx.zoho.com`, `mx2.zoho.com`, `mx3.zoho.com` | `include:zoho.com` |
| `zoho.eu` | `eu` | `mx.zoho.eu`, `mx2.zoho.eu`, `mx3.zoho.eu` | `include:zoho.eu` |
| `zoho.in` | `in` | `mx.zoho.in`, `mx2.zoho.in`, `mx3.zoho.in` | `include:zoho.in` |
| `zoho.com.au` | `au` | `mx.zoho.com.au`, `mx2.zoho.com.au`, `mx3.zoho.com.au` | `include:zoho.com.au` |
| `zoho.jp` | `jp` | `mx.zoho.jp`, `mx2.zoho.jp`, `mx3.zoho.jp` | `include:zoho.jp` |
| `zohocloud.ca` | `ca` | `mx.zohocloud.ca`, `mx2.zohocloud.ca`, `mx3.zohocloud.ca` | `include:zohocloud.ca` |
| `zoho.sa` | `sa` | `mx.zoho.sa`, `mx2.zoho.sa`, `mx3.zoho.sa` | `include:zoho.sa` |
| `zoho.sg` | `sg` | `mx.zoho.sg`, `mx2.zoho.sg`, `mx3.zoho.sg` | `include:zoho.sg` |
| `zoho.ae` | `ae` | `mx.zoho.ae`, `mx2.zoho.ae`, `mx3.zoho.ae` | `include:zoho.ae` |

The script adds the three MX records, merges the Zoho include into a single SPF record (creating `v=spf1 include:<data center domain> ~all` when there is none), and adds `_dmarc` with `v=DMARC1; p=none; rua=mailto:business@weaveward.com` only when no DMARC record exists. It warns about any other MX record: delete those, because an MX with a lower priority number would receive the mail instead. If Zoho shows different MX hosts from the plan, add Zoho's by hand in DNS > Records and skip `--zoho-region`.

Back in Zoho, choose Verify All Records. MX usually passes within an hour or two; SPF and DKIM can take longer to show as verified.

### 8. Turn on DKIM

In the Admin Console open Domains > `weaveward.com` > Email Configuration > DKIM > Add, enter the selector `zoho` (choose 2048 bits if Zoho offers a choice) and copy the TXT value. Publish it:

```powershell
npm run cloudflare:zone -- --zoho-dkim-selector zoho --zoho-dkim-value "v=DKIM1; k=rsa; p=MIIBIjAN..." --apply
```

Or add a TXT record named `zoho._domainkey` with the value by hand. Then choose Verify on the selector in Zoho and enable DKIM, making `zoho` the default selector. The `--zoho-*` options can be combined in one run.

### 9. Test

- From a Gmail account, send one message to each of the six addresses and check that each lands with the right people
- Reply from Zoho as `sales@weaveward.com`, open the reply in Gmail and use Show original: SPF, DKIM (signed by `weaveward.com`) and DMARC should all say PASS
- Check the published records from PowerShell: `nslookup -type=MX weaveward.com 1.1.1.1`, `nslookup -type=TXT weaveward.com 1.1.1.1`, `nslookup -type=TXT zoho._domainkey.weaveward.com 1.1.1.1` and `nslookup -type=TXT _dmarc.weaveward.com 1.1.1.1`
- Zoho's toolkit at zohomail.tools checks MX, SPF and DKIM in one place

### 10. Phones and security

Install the Zoho Mail app (Android or iOS) for both users and the Zoho Mail Admin app for the super administrator. Turn on two-factor authentication for both users, for example with Zoho OneAuth.

### 11. Two weeks later

Read the DMARC reports that arrive at `business@`. Once the only senders listed are Zoho and Resend and both pass, change the `_dmarc` record by hand to `p=quarantine`. The script never edits an existing DMARC record.

## SMTP and IMAP settings for later

| Use | Host | Port | Security |
|---|---|---|---|
| Sending (SMTP) | `smtppro.zoho.com` (or your data center's domain, such as `smtppro.zoho.in`) | 465 | SSL |
| Sending (SMTP) | Same host | 587 | STARTTLS |
| Receiving (IMAP) | `imappro.zoho.com` (or your data center's domain) | 993 | SSL |

- The username is the full address, and the From address must be the user's own address or one of its aliases
- With two-factor authentication on, create an app-specific password for each app; a user who signs in to Zoho with Google needs a Zoho or app-specific password here as well
- The Forever Free plan has no IMAP, POP or ActiveSync, so plan on Mail Lite before connecting other mail apps or sending through SMTP from software
- The website does not use Zoho SMTP. It sends through Resend, described next

## Website notifications through Resend

When `RESEND_API_KEY`, `LEAD_EMAIL_FROM` and `LEAD_NOTIFICATION_EMAIL` are all set, every saved enquiry sends two emails through Resend's API: a notification to `LEAD_NOTIFICATION_EMAIL` (`sales@weaveward.com`) with Reply-To set to the visitor, and an acknowledgement to the visitor. The enquiry is saved first, so a Resend outage never loses it. Resend sends from `send.weaveward.com`, so its MX and SPF records live on that subdomain and never touch Zoho's records on the apex, and its sending reputation stays separate.

1. Create a Resend account at resend.com, open Domains > Add Domain, enter `send.weaveward.com` and pick a region (the MX value depends on it)
2. Add the records Resend lists to Cloudflare under DNS > Records, all DNS only. Cloudflare names are relative to `weaveward.com`, so they look like this:

   | Type | Name | Content | Priority |
   |---|---|---|---|
   | MX | `send.send` | `feedback-smtp.<region>.amazonses.com`, copied from Resend | 10 |
   | TXT | `send.send` | `v=spf1 include:amazonses.com ~all` | |
   | TXT | `resend._domainkey.send` | The DKIM key Resend shows | |

3. Choose Verify in Resend
4. Create an API key under API Keys with Sending access, limited to `send.weaveward.com`
5. Put the three values in `.env.local`, then upload them with `npm run cloudflare:bootstrap -- --apply` (add `--overwrite-secrets` when replacing older values):

   ```dotenv
   RESEND_API_KEY=re_your_key
   LEAD_EMAIL_FROM="Weaveward <website@send.weaveward.com>"
   LEAD_NOTIFICATION_EMAIL=sales@weaveward.com
   ```

6. Send a test enquiry from the contact page and check that the notification reaches `sales@` and that replying to it addresses the visitor

`website@send.weaveward.com` has no mailbox behind it. The DMARC record on the apex also covers the subdomain.

## Troubleshooting

- Mail does not arrive: `nslookup -type=MX weaveward.com 1.1.1.1` must list only the three Zoho hosts. Run the zone script without `--apply` to see Email Routing or stray MX warnings
- Zoho cannot verify the domain: the TXT record must be on `@` with the exact value; wait a few minutes and retry
- Messages land in spam: check that DKIM is enabled in Zoho and that the SPF record includes your data center's domain, and that there is only one SPF record
