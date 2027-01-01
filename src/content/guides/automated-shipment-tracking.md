---
title: "Automated Shipment Tracking"
date: 2021-08-31
description: "How I get tracking numbers from my inbox into Parcel automatically, plus my old setup with Gmail and Deliveries."
tags: [email, automation, shipping]
growthStage: published
---

*Updated January 1, 2027*

<h2 id="overview">How I use Parcel</h2>

I’ve got a [Grok Bot](https://grok.com/help/products-and-models/what-is-grok-bot) named Triage that sorts my email as it comes in throughout the day. One of the little jobs I’ve given it is to keep an eye out for shipping notices and tracking numbers. When it finds one, it adds the package to [Parcel](https://parcel.app/) for me.

I used Deliveries for years. I switched to Parcel because it does a better job of tracking packages from a few of the shipping companies I use.

If you’re setting this up for yourself, you’ll need a Parcel Premium subscription. You can [generate an API key on the web](https://web.parcelapp.net/). Give your bot access to [Parcel’s Add Delivery API](https://parcel.app/help/api-add-delivery.html) and ask it to send the tracking number, the carrier’s code and a short description of what’s coming.

One little tip here. Have your bot wait for an actual tracking number. Otherwise, the “We’re getting your order ready” email and the “Your order has shipped” email can look an awful lot alike.

<h2 id="notes--bonus-tips">A note about tracking updates</h2>

Getting the tracking number into the app is the easy part these days. Shipping companies have slowly started [limiting the tracking information they share with apps](https://junecloud.com/journal/mac/the-future-of-deliveries.html). If you’ve ever tapped on a package in your tracking app and ended up on the carrier’s website, that’s probably why.

For services tracking lots of packages, that data can get expensive, too. [USPS now charges some third-party services a monthly fee](https://www.usps.com/business/api-access.htm) to access tracking data. You can still look up your own package on the USPS website for free.

## My old setup with Gmail and Deliveries

If you’d prefer to do this without AI, here’s how I originally set it up in 2021. I used a Gmail filter to pick out shipping emails and forward them to [Deliveries](https://junecloud.com/software/iphone/deliveries.html).

<h3 id="3-enable-junecloud-sync-in-the-deliveries-app">1. Get your Mail to Deliveries address</h3>

You’ll need a Deliveries subscription for this. Enable Junecloud sync in Deliveries, then choose **Turn on Mail to Deliveries** in the sync settings. [Junecloud will give you an email address](https://junecloud.com/support/deliveries-ios/mail-to-deliveries.html) to forward your shipping emails to. Keep that address to yourself. Anybody who has it can add packages to your account.

<h3 id="1-create-a-new-filter-in-your-google-email-account">2. Find your shipping emails in Gmail</h3>

Open Gmail on your computer, click the search options icon in the search bar and paste this into the **Has the words** field.

```
{ "tracking number" "tracking numbers" "tracking no" "track my" "track package" "track shipment" "track your order" "track your package" "track your shipment" "track the status" "tracking link" "tracking id" "tracking information" "shipping information" "shipment tracking" "shipment status" "shipping confirmation" "shipment from" "shipped by" "priority tracking" subject:"order AROUND 2 shipped" } -{ subject:"[confidential]" subject:(bank account) subject:banking }
```

Click **Search** and take a look at what comes up. You’ll probably want to tweak this a bit. An email that says “your shipping information is coming soon” will match even though there’s nothing to track yet.

I like to [create a filter](https://support.google.com/mail/answer/6579?hl=en) that applies a `tracking` label to these emails. I’d let it run for a few days before turning on forwarding. Gmail will forward the entire email, so if you’re seeing anything in there you wouldn’t want to share, narrow the search to the stores you order from.

<h3 id="2-forward-filtered-mail-to-deliveries-app">3. Forward the matches to Deliveries</h3>

In [Gmail’s forwarding settings](https://support.google.com/mail/answer/10957?hl=en), add your Mail to Deliveries address. Junecloud should send Gmail’s confirmation email back to you so you can verify the address. Leave forwarding turned off for the inbox as a whole.

Go back to **Filters and Blocked Addresses** in Gmail, edit your filter and click **Continue**. Check **Forward it to**, select your Mail to Deliveries address and click **Update filter**.

The next time a shipping email matches your filter, Junecloud will look for a tracking number and add the package to Deliveries. You can also forward the occasional email yourself if the filter misses one.
