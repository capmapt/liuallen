Suppose a startup can get a customer’s monthly AI bill down from $100,000 to $60,000. In return, it gets a quarter of the savings.

That’s $10,000 a month from one customer. Nice business.

On Monday morning, the model provider cuts its prices by 90 percent.

What goes on Tuesday’s invoice?

I’ve spent more than a decade in venture capital and private equity, worked with startups and investors at Amazon Web Services, and now run Silicon Valley Technology Review (SVTR). I’ve come to appreciate how differently I read the same price announcement depending on where I’m sitting.

As a customer, I’d love to wake up to one of those every Monday. At AWS, I’d be thinking about founders who’d shelved an idea because the economics didn’t work. Who should we call back? As an investor, I’m a little worried about Tuesday.

## Run the numbers all the way through

Hold usage steady. Assume the price cut applies equally to the original and optimized workloads, and the contract measures savings against current prices. The $100,000 bill goes to $10,000. The $60,000 bill goes to $6,000. The startup gets a quarter of the $4,000 difference.

A thousand dollars.

The technology works as well as ever. The customer still saves 40 percent. The startup just lost 90 percent of its revenue from that account.

The obvious objection is that people use more of something when it gets cheaper. I buy that. How much more? In this case, the customer has to run ten times the volume just to get the startup back to its old revenue. If serving that volume costs the startup more in compute, we still have to have a conversation about gross profit.

Where did I get the nerve to put a 90 percent price cut in the question?

Stanford’s 2025 AI Index tracked the price of inference at a particular level of performance, roughly what GPT-3.5 scored on a benchmark called MMLU. In November 2022, the price was $20 per million tokens. By October 2024, a model could clear that bar for seven cents.[^1]

Those are different models clearing the same benchmark at different points in time. I wouldn’t walk into a budget meeting and tell finance to divide next year’s AI spend by 280. Two models that look interchangeable on a public benchmark can behave very differently on the requests that give your support team fits.

But before I invest in a company that gets paid to save tokens, I’m going to work through that invoice.

![An engineer connects a fiber-optic cable](/essays/investing-in-ai-infrastructure/01.webp)

## A good product can end up in somebody else’s release notes

One habit I picked up at AWS is reading the cloud providers’ release notes right after I read a startup’s pitch.

Take an old example from Amazon’s own product line. Teams running data jobs on Amazon EMR could turn on a feature called EMRFS Consistent View. It kept a separate record of file metadata in a DynamoDB table. One problem it helped solve was that a job could write files to S3 and the next job might not see all of them right away when it listed the contents.

On December 1, 2020, S3 introduced strong read-after-write consistency. Look up Consistent View in the EMR documentation today. The opening paragraph tells you that you no longer need it.[^2]

I like this example because even a tool built by one team at AWS could be made redundant by an upgrade from another team at AWS.

Had a startup been selling a solution to that problem, I could easily imagine happy customers and strong renewals. I could also imagine owning the investment for seven or eight years. How badly the problem hurts today and how long it will support a standalone business are two separate questions.

So if a cloud provider gave away your most popular feature tomorrow, what would customers still come to you for?

“We work across clouds” can be a promising start. Next I’d like to meet a couple of customers who actually ran the same workload on two clouds in the last ninety days. Who signed off? How long did it take to switch? Did they switch back?

## What I’d pay extra for

Running SVTR has taught me that I’m a fairly unreasonable buyer myself.

If I’m turning a funding announcement into a short summary in Chinese, sure, I’ll try a cheaper model. Ask me to move our entire research process over and I’ll start digging up the worst records in our venture database.

There’s the startup whose English brand bears no resemblance to its legal name in Chinese. There’s the paragraph that mentions a portfolio company right next to a dollar amount that happens to be the size of the fund. Then there’s the company that got acquired, only to have an unrelated team launch a product under the same name years later.

How does the new model handle those? Where it disagrees with the old one, how do I tell whether it caught a mistake or made a fresh one? If we find out a week later that something went wrong, can we identify the affected records and roll back just those changes?

I’d pay a team to help me answer those questions. Every time a better model comes out, I want to try it. The faster the models turn over, the more often I need that tool.

My willingness to buy gets us to a sample size of one. Before I invest, I’d like to know whether the next customer can use the product as it stands or whether we’ll have to send an engineer to live with them for six months.

![A customer service representative working through a call](/essays/investing-in-ai-infrastructure/02.webp)

## What did that phone call cost?

Imagine a company that handles customer service calls with AI. A new inference vendor quotes half the price per minute and shows up with a gorgeous latency chart.

If I owned a piece of that company, I’d ask to listen to a few calls that got transferred to a human.

The caller has read her order number twice. The new system still can’t make it out. A rep picks up and starts over. The first two minutes were a bargain. Who’s counting the next eight?

I’d take a batch of similar cases and add up the model charges, phone charges, retries, and staff time. I’d include the calls people made the next day about the very same orders. Then I’d divide by the number of cases we actually resolved. If that figure comes down, you’ve got a good opening for a renewal conversation.

There’s a trap here for investors, too. A talented team can listen to every one of those calls for its first customer, fix the workflow, and deliver terrific results. If the founder still has to put on the headset and start from scratch for customer number twenty, some of the cost of delivering the service may be sitting in R&D.

> I’d ask the team to pull up two calendars, one from their first customer rollout and one from their most recent.

What did they do both times? Which meetings disappeared? Where did they still need their most expensive engineer? Some days I’d take those two calendars over a two-year revenue forecast.

## Who I’d call first

If I were building an AI infrastructure portfolio from scratch today, I’d start with three conversations.

I’d look for teams that make it safe to switch models by replaying a customer’s own work, showing what changed, and giving them a way back. I’d want to meet people driving down both failure rates and total cost in a tough production setting, like the one on that phone call. And I’d talk to operators who control a scarce physical resource and can walk me through how the terms on their power, equipment, and customer contracts line up.

That last group gets its own spreadsheet. A data center leased to a tenant for five years and a compute order the customer can cancel next month deserve very different valuations. If the customer walks, who’s still paying the rent and the power bill? That’s one habit from private equity I’m keeping.

I’d still take the meeting with the startup at the beginning of this essay. Show me that the next time prices drop, customers will call you to move more of their business onto the new model, and that they’ll pay you to handle the move.

Now there’s an invoice I’d like to see.
