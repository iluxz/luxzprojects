import re
content = open('D:/luxzprojects/index.html', encoding='utf-8').read()
links = re.findall(r'<a[^>]*href="([^"]*)"[^>]*>([^<]*)</a>', content)
print('Total links:', len(links))
for href, text in links:
    safe_text = text.strip().encode('ascii', errors='replace').decode('ascii')
    print(f'  {safe_text:20s} -> {href}')
