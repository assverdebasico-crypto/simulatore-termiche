import cairocffi as cairo, math, sys
out = sys.argv[1]
def draw(size, maskable=False, path=None):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size)
    c = cairo.Context(s)
    c.scale(size / 512, size / 512)
    # sfondo
    if not maskable:
        r = 110
        c.new_sub_path()
        c.arc(512 - r, r, r, -math.pi / 2, 0); c.arc(512 - r, 512 - r, r, 0, math.pi / 2)
        c.arc(r, 512 - r, r, math.pi / 2, math.pi); c.arc(r, r, r, math.pi, 1.5 * math.pi)
        c.close_path(); c.clip()
    g = cairo.LinearGradient(0, 0, 0, 512)
    g.add_color_stop_rgb(0, 0.10, 0.30, 0.55); g.add_color_stop_rgb(0.62, 0.55, 0.75, 0.92); g.add_color_stop_rgb(1, 0.95, 0.80, 0.55)
    c.set_source(g); c.paint()
    k = 0.78 if maskable else 1.0
    c.translate(256, 256); c.scale(k, k); c.translate(-256, -256)
    # sole
    c.set_source_rgba(1, 0.93, 0.6, 0.95); c.arc(370, 150, 44, 0, 2 * math.pi); c.fill()
    # montagne
    c.set_source_rgb(0.20, 0.30, 0.22)
    c.move_to(0, 390); c.line_to(90, 300); c.line_to(150, 335); c.line_to(250, 250); c.line_to(330, 330); c.line_to(390, 300)
    c.line_to(512, 380); c.line_to(512, 512); c.line_to(0, 512); c.close_path(); c.fill()
    c.set_source_rgb(0.12, 0.36, 0.52)
    c.move_to(0, 430); c.curve_to(150, 420, 300, 440, 512, 425); c.line_to(512, 512); c.line_to(0, 512); c.close_path(); c.fill()
    # vela
    c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.set_source_rgb(1.0, 0.82, 0.25); c.set_line_width(30)
    c.arc(256, 260, 120, math.radians(205), math.radians(335)); c.stroke()
    c.set_source_rgba(0.1, 0.1, 0.12, 0.85); c.set_line_width(4)
    for a in (210, 240, 270, 300, 330):
        x = 256 + 120 * math.cos(math.radians(a)); y = 260 + 120 * math.sin(math.radians(a))
        c.move_to(x, y + 14); c.line_to(256, 290); c.stroke()
    c.set_source_rgb(0.12, 0.12, 0.15); c.arc(256, 296, 11, 0, 2 * math.pi); c.fill()
    # termica stilizzata
    c.set_source_rgba(1, 1, 1, 0.55); c.set_line_width(7)
    for i, rad in enumerate((26, 44, 62)):
        c.arc(256, 360 - i * 4, rad, math.radians(200), math.radians(340)); c.stroke()
    s.write_to_png(path)
for sz in (192, 512, 180):
    draw(sz, False, f'{out}/icon-{sz}.png')
draw(512, True, f'{out}/icon-maskable-512.png')
print('ok')
