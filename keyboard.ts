//      --------------------
//      | !"#$%&'()*+,-./01|
//      |23456789:;<=>?@ABC|
//      |DEFGHIJKLMNOPQRSTU|
//      |VWXYZ[\]^_`abcdefg|
//      |hijklmnopqrstuvwxy|
//      |z{|}              |
//      |                  |
//      --------------------
export function getIndexByChar(chr?: string): [number, number] | null
{
    if (chr === undefined) return null;
    switch(chr) {
        case ' ':
            return [0, 6];
        case '!':
            return [1, 6];
        case '"':
            return [2, 6];
        case '#':
            return [3, 6];
        case '$':
            return [4, 6];
        case '%':
            return [5, 6];
        case '&':
            return [6, 6];
        case `'`:
            return [7, 6];
        case '(':
            return [8, 6];
        case ')':
            return [9, 6];
        case '*':
            return [10, 6];
        case '+':
            return [11, 6];
        case ',':
            return [12, 6];
        case '-':
            return [13, 6];
        case '.':
            return [14, 6];
        case '/':
            return [15, 6];
        case '0':
            return [16, 6];
        case '1':
            return [17, 6];
        case '2':
            return [0, 5];
        case '3':
            return [1, 5];
        case '4':
            return [2, 5];
        case '5':
            return [3, 5];
        case '6':
            return [4, 5];
        case '7':
            return [5, 5];
        case '8':
            return [6, 5];
        case '9':
            return [7, 5];
        case ':':
            return [8, 5];
        case ';':
            return [9, 5];
        case '<':
            return [10, 5];
        case '=':
            return [11, 5];
        case '>':
            return [12, 5];
        case '?':
            return [13, 5];
        case '@':
            return [14, 5];
        case 'A':
            return [15, 5];
        case 'B':
            return [16, 5];
        case 'C':
            return [17, 5];
        case 'D':
            return [0, 4];
        case 'E':
            return [1, 4];
        case 'F':
            return [2, 4];
        case 'G':
            return [3, 4];
        case 'H':
            return [4, 4];
        case 'I':
            return [5, 4];
        case 'J':
            return [6, 4];
        case 'K':
            return [7, 4];
        case 'L':
            return [8, 4];
        case 'M':
            return [9, 4];
        case 'N':
            return [10, 4];
        case 'O':
            return [11, 4];
        case 'P':
            return [12, 4];
        case 'Q':
            return [13, 4];
        case 'R':
            return [14, 4];
        case 'S':
            return [15, 4];
        case 'T':
            return [16, 4];
        case 'U':
            return [17, 4];
        case 'V':
            return [0, 3];
        case 'W':
            return [1, 3];
        case 'X':
            return [2, 3];
        case 'Y':
            return [3, 3];
        case 'Z':
            return [4, 3];
        case '[':
            return [5, 3];
        case '\\':
            return [6, 3];
        case ']':
            return [7, 3];
        case '^':
            return [8, 3];
        case '_':
            return [9, 3];
        case '`':
            return [10, 3];
        case 'a':
            return [11, 3];
        case 'b':
            return [12, 3];
        case 'c':
            return [13, 3];
        case 'd':
            return [14, 3];
        case 'e':
            return [15, 3];
        case 'f':
            return [16, 3];
        case 'g':
            return [17, 3];
        case 'h':
            return [0, 2];
        case 'i':
            return [1, 2];
        case 'j':
            return [2, 2];
        case 'k':
            return [3, 2];
        case 'l':
            return [4, 2];
        case 'm':
            return [5, 2];
        case 'n':
            return [6, 2];
        case 'o':
            return [7, 2];
        case 'p':
            return [8, 2];
        case 'q':
            return [9, 2];
        case 'r':
            return [10, 2];
        case 's':
            return [11, 2];
        case 't':
            return [12, 2];
        case 'u':
            return [13, 2];
        case 'v':
            return [14, 2];
        case 'w':
            return [15, 2];
        case 'x':
            return [16, 2];
        case 'y':
            return [17, 2];
        case 'z':
            return [0, 1];
        case '{':
            return [1, 1];
        case '|':
            return [2, 1];
        case '}':
            return [3, 1];
        case '~':
            return [4, 1];
    }
    return null;
}
