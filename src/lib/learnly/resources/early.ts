import type { ActivityPage } from './types';
export type Seed = { title: string; type: string; subject: string; skill: string; page: ActivityPage; language?: string; guidance?: string };
export const earlySeeds: Record<string, Seed[]> = {
 '1-2': [
 {title:'Colour the Animals',type:'Colouring sheet',subject:'Creativity',skill:'Mark-making',page:{title:'COLOUR THE ANIMALS',instruction:'Make marks on the cat and fish.',kind:'colouring',pictures:['cat','fish']}},
 {title:'Find the Same Picture',type:'Matching activity',subject:'Language',skill:'Picture recognition',page:{title:'FIND THE SAME PICTURE',instruction:'Point to the picture that is the same.',kind:'matching',pictures:['apple','cat','fish']}},
 {title:'My Leaf Collection',type:'Science activity',subject:'Science',skill:'Nature exploration',page:{title:'MY LEAF COLLECTION',instruction:'With a grown-up, paste a safe leaf picture in each box.',kind:'paste',pictures:['leaf'],prompts:['My first leaf','My second leaf','My third leaf']},guidance:'Use adult-prepared paper leaf pictures, or large safe leaves checked by an adult. No unknown plants, berries, mushrooms, sharp objects or choking hazards. Supervise all pasting; keep glue out of the mouth.'},
 {title:'Big Shape Garden',type:'Worksheet',subject:'Math',skill:'Shape exploration',page:{title:'BIG SHAPE GARDEN',instruction:'Place a big paper shape in each garden bed.',kind:'paste',pictures:['circle','square','triangle'],prompts:['Round shape','Square shape','Triangle shape']}},
 {title:'My First Marks',type:'Worksheet',subject:'Creativity',skill:'Sensory marks',page:{title:'MY FIRST MARKS',instruction:'Make a big mark. Try another mark.',kind:'drawing',prompts:['A mark here','More marks here']}},
 {title:'Point to Familiar Things',type:'Flashcards',subject:'Language',skill:'Familiar vocabulary',page:{title:'LOOK AND POINT',instruction:'Find the apple. Find the cat. Find the sun.',kind:'vocabulary',pictures:['apple','cat','sun'],prompts:['apple','cat','sun']}},
 {title:'Big and Small',type:'Matching activity',subject:'Math',skill:'Size awareness',page:{title:'BIG AND SMALL',instruction:'Point to a big shape. Point to a small shape.',kind:'counting',pictures:['circle','square','triangle'],prompts:['Find the big circle','Find the small square','Find the triangle']}},
 {title:'हिन्दी: देखो और बोलो',type:'Flashcards',subject:'Language',skill:'Hindi picture words',language:'Hindi',page:{title:'देखो और बोलो',instruction:'चित्र देखो। सुनो।',kind:'vocabulary',pictures:['flower','fish','sun'],prompts:['फूल','मछली','सूरज']}},
 {title:'संस्कृत: चित्रपरिचयः',type:'Flashcards',subject:'Language',skill:'Sanskrit listening',language:'Sanskrit',page:{title:'चित्रपरिचयः',instruction:'पश्य। शृणु।',kind:'vocabulary',pictures:['flower','fish','leaf'],prompts:['पुष्पम्','मत्स्यः','पत्रम्']}},
 ],
 '2-3': [
 {title:'Shape Colouring',type:'Colouring sheet',subject:'Math',skill:'Recognising shapes',page:{title:'COLOUR THE SHAPES',instruction:'Colour the round shapes. Then colour the squares.',kind:'colouring',pictures:['circle','square','triangle']}},
 {title:'Animal Pairs',type:'Matching activity',subject:'Language',skill:'Matching pictures',page:{title:'ANIMAL PAIRS',instruction:'Join each animal to its matching picture.',kind:'matching',pictures:['cat','bird','fish']}},
 {title:'Roads for Little Fingers',type:'Tracing sheet',subject:'Movement',skill:'Following broad paths',page:{title:'FOLLOW THE ROADS',instruction:'Move your finger along each road. Try a chunky crayon.',kind:'tracing',trace:['line','curve','zigzag']}},
 {title:'One Two Three Apples',type:'Worksheet',subject:'Math',skill:'Counting with objects',page:{title:'COUNT AND MATCH',instruction:'Count with a grown-up. Join each group to its number.',kind:'counting',pictures:['apple'],prompts:['1','2','3']}},
 {title:'Paste a Shape House',type:'Worksheet',subject:'Creativity',skill:'Placing shapes',page:{title:'BUILD A SHAPE HOUSE',instruction:'Paste a large triangle roof and square walls.',kind:'paste',pictures:['triangle','square'],prompts:['Roof','Walls','Window']}},
 {title:'Sun Rain Flower',type:'Story activity',subject:'Science',skill:'Picture sequencing',page:{title:'A FLOWER GROWS',instruction:'Point to sun, rain and flower. Draw rain in the middle box.',kind:'drawing',pictures:['sun','flower'],prompts:['Sun warms the garden','Rain wets the garden','A flower grows']}},
 {title:'Garden Finds',type:'Science activity',subject:'Science',skill:'Observing nature',page:{title:'GARDEN FINDS',instruction:'Draw a leaf and a flower you see with a grown-up.',kind:'drawing',prompts:['A leaf','A flower']}},
 {title:'हिन्दी: चित्र मिलाओ',type:'Matching activity',subject:'Language',skill:'Hindi picture matching',language:'Hindi',page:{title:'चित्र मिलाओ',instruction:'एक जैसे चित्र मिलाओ।',kind:'matching',pictures:['flower','fish','sun']}},
 {title:'संस्कृत: पुष्पम्',type:'Colouring sheet',subject:'Language',skill:'Sanskrit picture vocabulary',language:'Sanskrit',page:{title:'पुष्पम्',instruction:'पुष्पं पश्य।',kind:'colouring',pictures:['flower','leaf']}},
 ],
 '3-5': [
 {title:'Lines Curves and Waves',type:'Tracing sheet',subject:'Movement',skill:'Pre-writing strokes',page:{title:'LINES AND CURVES',instruction:'Trace each path. Draw your own path below.',kind:'tracing',trace:['line','curve','zigzag']}},
 {title:'Trace the Letter A',type:'Tracing sheet',subject:'Language',skill:'Letter formation',page:{title:'TRACE THE LETTER A',instruction:'Start at the top. Trace A. Try one on your own.',kind:'tracing',trace:['A','A','A'],pictures:['apple']}},
 {title:'Numbers 1 2 3',type:'Tracing sheet',subject:'Math',skill:'Number formation',page:{title:'TRACE 1 2 3',instruction:'Trace the numbers. Count the apples.',kind:'tracing',trace:['1','2','3'],pictures:['apple']}},
 {title:'Counting Garden',type:'Worksheet',subject:'Math',skill:'Counting to five',page:{title:'COUNT AND MATCH',instruction:'Count each row. Join it to the correct number.',kind:'counting',pictures:['flower'],prompts:['2','4','5']}},
 {title:'What Comes Next?',type:'Worksheet',subject:'Math',skill:'Repeating patterns',page:{title:'FINISH THE PATTERNS',instruction:'Draw the next shape in the empty box.',kind:'math',prompts:['circle, square, circle, square, ____','triangle, triangle, circle, triangle, triangle, ____','circle, triangle, square, circle, triangle, ____'],answers:['circle','circle','square']}},
 {title:'First Sounds',type:'Matching activity',subject:'Language',skill:'Beginning phonics',page:{title:'FIRST SOUNDS',instruction:'Say the word. Join each picture to its first sound.',kind:'vocabulary',pictures:['cat','fish','sun'],prompts:['c','f','s']}},
 {title:'Draw a Plant',type:'Science activity',subject:'Science',skill:'Plant observation',page:{title:'MY PLANT PICTURE',instruction:'Look at a safe plant with a grown-up. Draw what you see.',kind:'drawing',prompts:['Draw the whole plant','Draw a leaf close up']}},
 {title:'हिन्दी: अ पहचानो',type:'Tracing sheet',subject:'Language',skill:'Hindi letter recognition',language:'Hindi',page:{title:'अ पहचानो',instruction:'अ देखो। अ पर उँगली चलाओ।',kind:'tracing',trace:['अ','अ','अ']}},
 {title:'संस्कृत: वर्णाः',type:'Tracing sheet',subject:'Language',skill:'Sanskrit vowel recognition',language:'Sanskrit',page:{title:'वर्णाः',instruction:'अ आ इ ई',kind:'tracing',trace:['अ','आ','इ']}},
 ],
};
