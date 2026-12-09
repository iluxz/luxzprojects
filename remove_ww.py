content = open('D:/luxzprojects/index.html', encoding='utf-8').read()

# Find water world card start
needle = 'haydee: water world'
idx = content.find(needle)
# Go back to find <div class="project-card">
card_start = content.rfind('<div class="project-card">', 0, idx)
# Find end of this card (next </div> after the card that closes it)
# The card ends with </div>\n\n        <div class="project-card"> or </div>\n      </div>
card_end = content.find('</div>\n\n        <div class="project-card">', card_start)
if card_end == -1:
    card_end = content.find('</div>\n      </div>\n    </section>', card_start)
print('card_start:', card_start)
print('card_end:', card_end)
print(repr(content[card_start:card_start+30]))
print(repr(content[card_end:card_end+40]))

# Remove the card + trailing blank lines
remove = content[card_start:card_end+8]  # include </div>\n\n
print('removing', len(remove), 'chars')
content = content[:card_start] + content[card_end+8:]
open('D:/luxzprojects/index.html', 'w', encoding='utf-8').write(content)
print('done water world')
